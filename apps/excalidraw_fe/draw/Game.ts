import { getExistingShapes } from "./http";
import type { Tool } from "@/compoennets/Canvas";

type Point = { x: number; y: number };

// CHANGED: every shape has an id; added "arrow" and "text"
export type Shape = (
  | { type: "rect"; x: number; y: number; width: number; height: number }
  | { type: "circle"; centx: number; centy: number; radius: number }
  | { type: "stroke"; startX: number; startY: number; endX: number; endY: number }
  | { type: "arrow"; startX: number; startY: number; endX: number; endY: number }
  | { type: "pencil"; points: Point[] }
  | { type: "text"; x: number; y: number; text: string }
) & { id: string };

const FONT_SIZE = 20;
const FONT = `${FONT_SIZE}px sans-serif`;
const HIT = 6; // click tolerance in px

// randomUUID only exists on https/localhost, so keep a fallback
const newId = () =>
  globalThis.crypto?.randomUUID?.() ??
  Math.random().toString(36).slice(2) + Date.now().toString(36);

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  let t = lenSq === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private existingShapes: Shape[];
  private roomId: string;
  private socket: WebSocket;
  private clicked = false;
  private startX = 0;
  private startY = 0;
  private selectedTool: Tool = "rect";
  private currentPoints: Point[] = [];
  // CHANGED: state for move and text
  private movingShape: Shape | null = null;
  private moved = false;
  private lastX = 0;
  private lastY = 0;
  private textInput: HTMLInputElement | null = null;
  private textX = 0;
  private textY = 0;

  constructor(canvas: HTMLCanvasElement, roomId: string, socket: WebSocket) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d")!;
    this.existingShapes = [];
    this.roomId = roomId;
    this.socket = socket;
    this.init();
    this.initHandlers();
    this.initMouseHandlers();
    this.setTool(this.selectedTool);
  }

  setTool(tool: Tool) {
    this.commitText(); // CHANGED: finish any open text box
    this.selectedTool = tool;
    // CHANGED: cursor per tool
    this.canvas.style.cursor =
      tool === "eraser" ? "cell" : tool === "move" ? "move" : tool === "text" ? "text" : "crosshair";
  }

  destroy() {
    this.canvas.removeEventListener("mousedown", this.mouseDownHandler);
    window.removeEventListener("mouseup", this.mouseUpHandler); // CHANGED: window
    this.canvas.removeEventListener("mousemove", this.mouseMoveHandler);
    this.socket.onmessage = null;
    this.closeTextInput();
  }

  async init() {
    try {
      this.existingShapes = await getExistingShapes(this.roomId);
    } catch (err) {
      console.error("Failed to load existing shapes:", err);
    }
    this.clearCanvas();
  }

  // CHANGED: one place that sends messages
  private send(payload: object) {
    if (this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ ...payload, roomId: this.roomId }));
    }
  }

  initHandlers() {
    this.socket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);

        if (message.type === "chat") {
          const parsed = JSON.parse(message.message);
          this.existingShapes.push(parsed.shape ?? parsed);
        } else if (message.type === "delete_shape") {
          this.existingShapes = this.existingShapes.filter((s) => s.id !== message.shapeId);
        } else if (message.type === "update_shape") {
          const updated = JSON.parse(message.message);
          this.existingShapes = this.existingShapes.map((s) =>
            s.id === message.shapeId ? updated : s,
          );
        } else if (message.type === "clear") {
          this.existingShapes = [];
        } else {
          return;
        }
        this.clearCanvas();
      } catch {
        // ignore malformed messages
      }
    };
  }

  // CHANGED: public, called by the trash button
  clearAll() {
    this.existingShapes = [];
    this.clearCanvas();
    this.send({ type: "clear" });
  }

  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = "rgba(0,0,0)";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.existingShapes.forEach((shape) => this.drawShape(shape));
  }

  // CHANGED: single drawing routine for saved shapes and previews
  private drawShape(shape: Shape) {
    const ctx = this.ctx;
    ctx.strokeStyle = "rgba(255,255,255)";
    ctx.fillStyle = "rgba(255,255,255)";
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    switch (shape.type) {
      case "rect":
        ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
        break;
      case "circle":
        ctx.beginPath();
        ctx.arc(shape.centx, shape.centy, shape.radius, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case "stroke":
        ctx.beginPath();
        ctx.moveTo(shape.startX, shape.startY);
        ctx.lineTo(shape.endX, shape.endY);
        ctx.stroke();
        break;
      case "arrow": {
        const angle = Math.atan2(shape.endY - shape.startY, shape.endX - shape.startX);
        const head = 14;
        ctx.beginPath();
        ctx.moveTo(shape.startX, shape.startY);
        ctx.lineTo(shape.endX, shape.endY);
        ctx.moveTo(shape.endX, shape.endY);
        ctx.lineTo(
          shape.endX - head * Math.cos(angle - Math.PI / 6),
          shape.endY - head * Math.sin(angle - Math.PI / 6),
        );
        ctx.moveTo(shape.endX, shape.endY);
        ctx.lineTo(
          shape.endX - head * Math.cos(angle + Math.PI / 6),
          shape.endY - head * Math.sin(angle + Math.PI / 6),
        );
        ctx.stroke();
        break;
      }
      case "pencil":
        this.drawSmoothLine(shape.points);
        break;
      case "text":
        ctx.font = FONT;
        ctx.textBaseline = "top";
        ctx.fillText(shape.text, shape.x, shape.y);
        break;
    }
  }

  private drawSmoothLine(points: Point[]) {
    if (points.length < 2) return;
    this.ctx.beginPath();
    this.ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length - 1; i++) {
      const midX = (points[i].x + points[i + 1].x) / 2;
      const midY = (points[i].y + points[i + 1].y) / 2;
      this.ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
    }
    const last = points[points.length - 1];
    this.ctx.lineTo(last.x, last.y);
    this.ctx.stroke();
  }

  // CHANGED: builds the shape for the current drag (used for preview and for saving)
  private buildShape(endX: number, endY: number): Shape | null {
    const width = endX - this.startX;
    const height = endY - this.startY;
    const id = "preview"; // the real id is set on mouse up

    switch (this.selectedTool) {
      case "rect":
        return { id, type: "rect", x: this.startX, y: this.startY, width, height };
      case "circle":
        return {
          id,
          type: "circle",
          centx: this.startX + width / 2,
          centy: this.startY + height / 2,
          radius: Math.max(Math.abs(width), Math.abs(height)) / 2,
        };
      case "line":
        return { id, type: "stroke", startX: this.startX, startY: this.startY, endX, endY };
      case "arrow":
        return { id, type: "arrow", startX: this.startX, startY: this.startY, endX, endY };
      case "pencil":
        return { id, type: "pencil", points: [...this.currentPoints] };
      default:
        return null;
    }
  }

  // CHANGED: push + redraw + send in one place
  private addShape(shape: Shape) {
    this.existingShapes.push(shape);
    this.clearCanvas();
    this.send({ type: "chat", message: JSON.stringify(shape), shapeId: shape.id });
  }

  // CHANGED: hit testing for eraser and move
  private hitTest(shape: Shape, x: number, y: number): boolean {
    switch (shape.type) {
      case "rect": {
        const x1 = Math.min(shape.x, shape.x + shape.width);
        const x2 = Math.max(shape.x, shape.x + shape.width);
        const y1 = Math.min(shape.y, shape.y + shape.height);
        const y2 = Math.max(shape.y, shape.y + shape.height);
        const inOuter = x >= x1 - HIT && x <= x2 + HIT && y >= y1 - HIT && y <= y2 + HIT;
        const inInner = x > x1 + HIT && x < x2 - HIT && y > y1 + HIT && y < y2 - HIT;
        return inOuter && !inInner;
      }
      case "circle":
        return Math.abs(Math.hypot(x - shape.centx, y - shape.centy) - shape.radius) <= HIT;
      case "stroke":
      case "arrow":
        return distToSegment(x, y, shape.startX, shape.startY, shape.endX, shape.endY) <= HIT;
      case "pencil":
        for (let i = 1; i < shape.points.length; i++) {
          const a = shape.points[i - 1];
          const b = shape.points[i];
          if (distToSegment(x, y, a.x, a.y, b.x, b.y) <= HIT) return true;
        }
        return false;
      case "text": {
        this.ctx.font = FONT;
        const w = this.ctx.measureText(shape.text).width;
        return x >= shape.x && x <= shape.x + w && y >= shape.y && y <= shape.y + FONT_SIZE;
      }
    }
  }

  private findShapeAt(x: number, y: number): Shape | null {
    for (let i = this.existingShapes.length - 1; i >= 0; i--) {
      if (this.hitTest(this.existingShapes[i], x, y)) return this.existingShapes[i];
    }
    return null;
  }

  private translate(shape: Shape, dx: number, dy: number) {
    switch (shape.type) {
      case "rect":
      case "text":
        shape.x += dx;
        shape.y += dy;
        break;
      case "circle":
        shape.centx += dx;
        shape.centy += dy;
        break;
      case "stroke":
      case "arrow":
        shape.startX += dx;
        shape.startY += dy;
        shape.endX += dx;
        shape.endY += dy;
        break;
      case "pencil":
        shape.points.forEach((p) => {
          p.x += dx;
          p.y += dy;
        });
        break;
    }
  }

  private eraseAt(x: number, y: number) {
    const target = this.findShapeAt(x, y);
    if (!target) return;
    this.existingShapes = this.existingShapes.filter((s) => s.id !== target.id);
    this.clearCanvas();
    this.send({ type: "delete_shape", shapeId: target.id });
  }

  // CHANGED: text tool uses a floating input over the canvas
  private openTextInput(x: number, y: number) {
    this.commitText();
    const input = document.createElement("input");
    input.type = "text";
    input.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:20;background:transparent;color:white;border:1px dashed #888;outline:none;font:${FONT};padding:0;min-width:120px;`;
    input.addEventListener("keydown", (ev) => {
      ev.stopPropagation();
      if (ev.key === "Enter") this.commitText();
      else if (ev.key === "Escape") this.closeTextInput();
    });
    input.addEventListener("blur", () => this.commitText());
    document.body.appendChild(input);
    this.textInput = input;
    this.textX = x;
    this.textY = y;
    input.focus();
  }

  private closeTextInput() {
    const input = this.textInput;
    this.textInput = null;
    input?.remove();
  }

  private commitText() {
    const input = this.textInput;
    if (!input) return;
    this.textInput = null;
    const text = input.value.trim();
    input.remove();
    if (!text) return;
    this.addShape({ id: newId(), type: "text", x: this.textX, y: this.textY, text });
  }

  mouseDownHandler = (e: MouseEvent) => {
    const tool = this.selectedTool;
    if (tool === "text") {
      e.preventDefault(); // keeps focus on the new input
      this.openTextInput(e.clientX, e.clientY);
      return;
    }
    this.clicked = true;
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.currentPoints = [{ x: e.clientX, y: e.clientY }];

    if (tool === "eraser") this.eraseAt(e.clientX, e.clientY);
    if (tool === "move") {
      this.movingShape = this.findShapeAt(e.clientX, e.clientY);
      this.moved = false;
    }
  };

  mouseUpHandler = (e: MouseEvent) => {
    if (!this.clicked) return;
    this.clicked = false;
    const tool = this.selectedTool;

    if (tool === "eraser") return;

    if (tool === "move") {
      if (this.movingShape && this.moved) {
        this.send({
          type: "update_shape",
          shapeId: this.movingShape.id,
          message: JSON.stringify(this.movingShape),
        });
      }
      this.movingShape = null;
      return;
    }

    const width = e.clientX - this.startX;
    const height = e.clientY - this.startY;
    const tooSmall = Math.abs(width) < 4 && Math.abs(height) < 4;

    if (tool === "pencil") {
      this.currentPoints.push({ x: e.clientX, y: e.clientY });
      if (this.currentPoints.length < 3) {
        this.currentPoints = [];
        this.clearCanvas();
        return;
      }
    } else if (tooSmall) {
      this.clearCanvas(); // removes the leftover preview
      return;
    }

    const shape = this.buildShape(e.clientX, e.clientY);
    this.currentPoints = [];
    if (!shape) return;
    shape.id = newId();
    this.addShape(shape);
  };

  mouseMoveHandler = (e: MouseEvent) => {
    if (!this.clicked) return;
    const tool = this.selectedTool;

    if (tool === "eraser") {
      this.eraseAt(e.clientX, e.clientY);
      return;
    }

    if (tool === "move") {
      if (this.movingShape) {
        this.translate(this.movingShape, e.clientX - this.lastX, e.clientY - this.lastY);
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.moved = true;
        this.clearCanvas();
      }
      return;
    }

    if (tool === "pencil") {
      const last = this.currentPoints[this.currentPoints.length - 1];
      if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) >= 2) {
        this.currentPoints.push({ x: e.clientX, y: e.clientY });
      }
    }

    const preview = this.buildShape(e.clientX, e.clientY);
    this.clearCanvas();
    if (preview) this.drawShape(preview);
  };

  initMouseHandlers() {
    this.canvas.addEventListener("mousedown", this.mouseDownHandler);
    window.addEventListener("mouseup", this.mouseUpHandler); // CHANGED: window, fixes the stuck preview
    this.canvas.addEventListener("mousemove", this.mouseMoveHandler);
  }
}