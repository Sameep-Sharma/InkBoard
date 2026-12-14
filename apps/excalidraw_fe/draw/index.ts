import { CircleLetterZ } from "lucide-react";

type Shape = {
  type:"rect",
  x:number,
  y:number,
  width:number,
  height:number
} | {
  type:"circle",
  centx:number,
  centy:number,
  radius:number
}


export function initDraw(ctx:CanvasRenderingContext2D,canvas:HTMLCanvasElement){

  let existingShapes:Shape[] = []

      if (!ctx) return;

      ctx.fillStyle = "rgba(0,0,0)";
      ctx?.fillRect(0, 0, canvas.width, canvas.height);

      let clicked = false;
      let startX = 0;
      let startY = 0;

      canvas.addEventListener("mousedown", (e) => {
        clicked = true;
        startX = e.clientX;
        startY = e.clientY;
        console.log(e.clientX, e.clientY);
      });
      canvas.addEventListener("mouseup", (e) => {
        clicked = false;
        const width = e.clientX - startX;
        const height = e.clientY - startY;
        existingShapes.push({
          type:"rect",
          x:startX,
          y:startY,
          width,
          height
        })

      });
      canvas.addEventListener("mousemove", (e) => {
        if (clicked) {
          const width = e.clientX - startX;
          const height = e.clientY - startY;
          clearCanvas(existingShapes,ctx,canvas)
          ctx.strokeStyle = "rgba(255,255,255)";
          ctx.strokeRect(startX, startY, width, height);
        }
      });
}

function clearCanvas(existingShapes:Shape[],ctx:CanvasRenderingContext2D,canvas:HTMLCanvasElement){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  ctx.fillStyle = "rgba(0,0,0)"
  ctx.fillRect(0, 0,canvas.width, canvas.height);

  existingShapes.map((shape) => {
    if(shape.type === "rect"){
      ctx.strokeStyle = "rgba(255,255,255)"
      ctx.strokeRect(shape.x,shape.y,shape.width,shape.height)
    }
  })
}