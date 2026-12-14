"use client";

import { initDraw } from "@/draw";
import { useEffect, useRef } from "react";

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d")

      if(!ctx)
        return

      initDraw(ctx ,canvas)
    }
  }, [canvasRef]);

  return (
    <div className="bg-white w-screen h-screen">
      <canvas
        ref={canvasRef}
        width={2080}
        height={1080}
        className="border border-black"
      />
    </div>
  );
}
