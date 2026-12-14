export function initDraw(ctx:CanvasRenderingContext2D,canvas:HTMLCanvasElement){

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
        console.log(e.clientX, e.clientY);
      });
      canvas.addEventListener("mousemove", (e) => {
        if (clicked) {
          const width = e.clientX - startX;
          const height = e.clientY - startY;
          console.log(e.clientX, e.clientY);
          ctx.clearRect(0, 0,width,height);
          ctx.fillStyle = "rgba(0,0,0)";
          ctx.fillRect(0, 0,canvas.width, canvas.height);
          ctx.strokeStyle = "rgba(255,255,255)";
          ctx.strokeRect(startX, startY, width, height);
        }
      });
}