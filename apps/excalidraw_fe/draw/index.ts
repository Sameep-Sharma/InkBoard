import { getExistingShapes } from "./http";

type Shape =
  | { type: "rect"; x: number; y: number; width: number; height: number }
  | { type: "circle"; centx: number; centy: number; radius: number }
  | { type: "stroke"; startX: number; startY: number; endX: number; endY: number };

// CHANGED: legacy. Replaced by the Game class and no longer used by Canvas.tsx.
export async function initDraw(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  roomId: string,
  socket: WebSocket,
) {
  let existingShapes: Shape[] = [];
  try {
    existingShapes = await getExistingShapes(roomId);
  } catch (err) {
    console.error("Failed to load existing shapes:", err);
  }

  if (!ctx) return;

  const onMessage = (event: MessageEvent) => {
    try {
      const message = JSON.parse(event.data);
      if (message.type === "chat") {
        const parsedShape = JSON.parse(message.message);
        existingShapes.push(parsedShape.shape ?? parsedShape);
        clearCanvas(existingShapes, ctx, canvas);
      }
    } catch {
      // ignore malformed messages
    }
  };

  socket.addEventListener("message", onMessage);
  clearCanvas(existingShapes, ctx, canvas);
  let clicked = false;
  let startX = 0;
  let startY = 0;

  const onMouseDown = (e: MouseEvent) => {
    clicked = true;
    startX = e.clientX;
    startY = e.clientY;
  };
  const onMouseUp = (e: MouseEvent) => {
    if (!clicked) return;
    clicked = false;
    const width = e.clientX - startX;
    const height = e.clientY - startY;

    //@ts-ignore
    const selectedTool = window.setTool;
    let shape: Shape | null = null;
    if (selectedTool === "rect") {
      shape = { type: "rect", x: startX, y: startY, width, height };
    } else if (selectedTool === "circle") {
      shape = {
        type: "circle",
        centx: startX + width / 2,
        centy: startY + height / 2,
        radius: Math.max(Math.abs(width), Math.abs(height)) / 2,
      };
    }
    if (!shape) return;

    existingShapes.push(shape);
    clearCanvas(existingShapes, ctx, canvas);
    const numericRoomId = Number(roomId);
    if (!Number.isInteger(numericRoomId) || numericRoomId <= 0) return;
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "chat",
          message: JSON.stringify(shape),
          roomId: numericRoomId,
        }),
      );
    }
  };
  const onMouseMove = (e: MouseEvent) => {
    if (clicked) {
      const width = e.clientX - startX;
      const height = e.clientY - startY;
      clearCanvas(existingShapes, ctx, canvas);
      ctx.strokeStyle = "rgba(255,255,255)";
      //@ts-ignore
      const selectedTool = window.setTool;
      if (selectedTool === "rect") {
        ctx.strokeRect(startX, startY, width, height);
      } else if (selectedTool === "circle") {
        const centerX = startX + width / 2;
        const centerY = startY + height / 2;
        const radius = Math.max(Math.abs(width), Math.abs(height)) / 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.closePath();
      }
    }
  };

  canvas.addEventListener("mousedown", onMouseDown);
  canvas.addEventListener("mouseup", onMouseUp);
  canvas.addEventListener("mousemove", onMouseMove);

  return () => {
    socket.removeEventListener("message", onMessage);
    canvas.removeEventListener("mousedown", onMouseDown);
    canvas.removeEventListener("mouseup", onMouseUp);
    canvas.removeEventListener("mousemove", onMouseMove);
  };
}

function clearCanvas(
  existingShapes: Shape[],
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(0,0,0)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  existingShapes.map((shape) => {
    ctx.strokeStyle = "rgba(255,255,255)";
    if (shape.type === "rect") {
      ctx.strokeRect(shape.x, shape.y, shape.width, shape.height);
    } else if (shape.type === "circle") {
      ctx.beginPath();
      ctx.arc(shape.centx, shape.centy, shape.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.closePath();
    } else if (shape.type === "stroke") {
      ctx.beginPath();
      ctx.moveTo(shape.startX, shape.startY);
      ctx.lineTo(shape.endX, shape.endY);
      ctx.stroke();
      ctx.closePath();
    }
  });
}