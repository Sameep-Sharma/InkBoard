"use client";

import { useEffect, useRef } from "react";
import { initDraw } from "@/draw";

export function Canvas({ roomId, socket }: { roomId: string; socket: WebSocket }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !roomId || !socket) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = () => {
      initDraw(ctx, canvas, roomId, socket)
        .then((fn) => {
          if (cancelled) {
            fn?.();
          } else {
            cleanup = fn;
          }
        })
        .catch(console.error);
    };

    if (socket.readyState === WebSocket.OPEN) {
      start();
    } else {
      socket.addEventListener("open", start, { once: true });
    }

    return () => {
      cancelled = true;
      socket.removeEventListener("open", start);
      cleanup?.();
    };
  }, [roomId, socket]);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={2080}
        height={1080}
        className="border border-black"
      />
    </div>
  );
}