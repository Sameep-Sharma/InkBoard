import axios from "axios";
import { HTTP_BACKEND } from "@/config";

type Shape =
  | {
      type: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      type: "circle";
      centx: number;
      centy: number;
      radius: number;
    } |{
      type:"stroke";
      startX:number;
      startY:number;
      endX:number;
      endY:number
    };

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
  console.log(existingShapes)

  if (!ctx) return;

  const onMessage = (event: MessageEvent) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg.type === "chat") {
        const parsedShape = JSON.parse(msg.message);
        existingShapes.push(parsedShape);
        clearCanvas(existingShapes, ctx, canvas);
      }
    } catch {
      // Ignore non-JSON or malformed messages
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

    // CHANGED: build the shape based on the selected tool
    //@ts-ignore
    const selectedTool = window.setTool;
    let shape: Shape | null =null;
    if (selectedTool === "rect") {
      shape = {
        type: "rect",
        x: startX,
        y: startY,
        width,
        height,
      };
    } else if (selectedTool === "circle") {
      shape = {
        type: "circle",
        centx: startX + width / 2,
        centy: startY + height / 2,
        radius: Math.max(Math.abs(width), Math.abs(height)) / 2,
      };
    } else {
      //TODO:add stroke logic
    }
    if(!shape)
        return;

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
      const selectedTool = window.setTool
      if(selectedTool === "rect"){
        ctx.strokeRect(startX, startY, width, height);
      }
      else if(selectedTool === "circle"){
        const centerX =startX +  width/2;
        const centerY = startY +  height/2;
        const radius = Math.max(Math.abs(width), Math.abs(height))/2; // CHANGED: Math.abs
        ctx.beginPath()
        ctx.arc(centerX,centerY,radius,0,Math.PI*2) // CHANGED: centerY
        ctx.stroke();
        ctx.closePath()
      }
      else{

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
    } else if (shape.type === "circle") { // CHANGED: draw saved circles
      ctx.beginPath();
      ctx.arc(shape.centx, shape.centy, shape.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.closePath();
    }
  });
}

async function getExistingShapes(roomId: string) {
  const res = await axios.get(`${HTTP_BACKEND}/chats/${roomId}`);
  const messages = res.data.messages;

  const shapes = messages.map((x: { message: string }) => {
    const messageData = JSON.parse(x.message);
    return messageData?.shape ?? messageData;
  });
  return shapes.filter(
    (shape: Shape | undefined) => shape && shape.type
  );
}