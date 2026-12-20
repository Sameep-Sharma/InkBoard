"use client";

import { useEffect, useRef, useState } from "react";
import { initDraw } from "@/draw";
import { IconButton } from "./IconButton";
import { Circle, LineChart, Pencil, PenLineIcon, RectangleHorizontal } from "lucide-react";

export type Tool = "pencil" | "rect" | "circle";

export function Canvas({ roomId, socket }: { roomId: string; socket: WebSocket }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<Tool>("rect");

  // CHANGED: store the current tool value (not the setter function)
  useEffect(() => {
    //@ts-ignore
    window.setTool = tool;
  }, [tool]);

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
          if (cancelled) fn?.();
          else cleanup = fn;
        })
        .catch(console.error);
    };

    if (socket.readyState === WebSocket.OPEN) start();
    else socket.addEventListener("open", start, { once: true });

    return () => {
      cancelled = true;
      socket.removeEventListener("open", start);
      cleanup?.();
    };
  }, [roomId, socket]);

  return (
    <div className="h-screen overflow-hidden">
      <canvas
        ref={canvasRef}
        width={window.innerWidth}
        height={window.innerHeight}
        className="block"
      />
      <TopBar tool={tool} setTool={setTool} />
    </div>
  );
}

function TopBar({ tool, setTool }: { tool: Tool; setTool: (t: Tool) => void }) {
  return (
    <div style={{ position: "fixed", top: 10, left: 10, zIndex: 10, display: "flex", gap: 8 }}>
      <IconButton icon={PenLineIcon} active={tool === "pencil"} onClick={() => setTool("pencil")} />
      <IconButton icon={RectangleHorizontal} active={tool === "rect"} onClick={() => setTool("rect")} />
      <IconButton icon={Circle} active={tool === "circle"} onClick={() => setTool("circle")} />
    </div>
  );
}