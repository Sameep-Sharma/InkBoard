"use client";

import { useEffect, useRef, useState } from "react";
import { IconButton } from "./IconButton";
import { Circle, PenLineIcon, RectangleHorizontal } from "lucide-react";
import { Game } from "@/draw/Game";

export type Tool = "pencil" | "rect" | "circle";

export function Canvas({ roomId, socket }: { roomId: string; socket: WebSocket }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<Game>();
  const [tool, setTool] = useState<Tool>("rect");

  // CHANGED: pushes the selected tool into the Game instance
  useEffect(() => {
    game?.setTool(tool);
  }, [tool, game]);

  useEffect(() => {
    if (!canvasRef.current || !roomId || !socket) return;

    const canvas = canvasRef.current;
    let g: Game | undefined; // CHANGED: keep a local ref so cleanup can destroy it

    const start = () => {
      g = new Game(canvas, roomId, socket);
      setGame(g);
    };

    if (socket.readyState === WebSocket.OPEN) start();
    else socket.addEventListener("open", start, { once: true });

    return () => {
      socket.removeEventListener("open", start);
      g?.destroy(); // CHANGED: removes the canvas listeners
      setGame(undefined);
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