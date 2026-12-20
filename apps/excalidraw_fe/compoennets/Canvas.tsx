"use client";

import { useEffect, useRef, useState } from "react";
import { IconButton } from "./IconButton";
import { Circle, Minus, PenLineIcon, RectangleHorizontal } from "lucide-react";
import { Game } from "@/draw/Game";
export type Tool = "pencil" | "rect" | "circle" | "line";

export function Canvas({
  roomId,
  socket,
}: {
  roomId: string;
  socket: WebSocket;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [game, setGame] = useState<Game>();
  const [tool, setTool] = useState<Tool>("rect");

  useEffect(() => {
    game?.setTool(tool);
  }, [tool, game]);

  useEffect(() => {
    if (!canvasRef.current || !roomId || !socket) return;

    const canvas = canvasRef.current;
    let g: Game | undefined;

    const start = () => {
      g = new Game(canvas, roomId, socket);
      setGame(g);
    };

    if (socket.readyState === WebSocket.OPEN) start();
    else socket.addEventListener("open", start, { once: true });

    return () => {
      socket.removeEventListener("open", start);
      g?.destroy();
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
      {/* CHANGED: pass roomId down */}
      <TopBar tool={tool} setTool={setTool} roomId={roomId} />
    </div>
  );
}

// CHANGED: accepts roomId
function TopBar({
  tool,
  setTool,
  roomId,
}: {
  tool: Tool;
  setTool: (t: Tool) => void;
  roomId: string;
}) {
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 10,
          left: 10,
          zIndex: 10,
          display: "flex",
          gap: 8,
        }}
      >
        <IconButton
          icon={PenLineIcon}
          active={tool === "pencil"}
          onClick={() => setTool("pencil")}
        />
        <IconButton
          icon={RectangleHorizontal}
          active={tool === "rect"}
          onClick={() => setTool("rect")}
        />
        <IconButton
          icon={Circle}
          active={tool === "circle"}
          onClick={() => setTool("circle")}
        />
        <IconButton
          icon={Minus}
          active={tool === "line"}
          onClick={() => setTool("line")}
        />
      </div>
      <button
        onClick={() => {
          navigator.clipboard.writeText(
            `${window.location.origin}/canvas/${roomId}`,
          );
        }}
        style={{ position: "fixed", top: 10, right: 10, zIndex: 10 }}
        className="relative cursor-pointer overflow-hidden rounded-lg border bg-black px-3 py-2 text-white before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-transform before:duration-1000 before:ease-in-out hover:before:translate-x-full"
      >
        Copy invite link
      </button>
    </>
  );
}
