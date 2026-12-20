"use client";

import { useEffect, useRef, useState } from "react";
import { initDraw } from "@/draw";
import { WS_URL } from "@/config";
import { Canvas } from "@/compoennets/Canvas";

export function RoomCanvas({ roomId }: { roomId: string }) {
  const [socket,setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    let cancelled = false;
    const ws = new WebSocket(`${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNzM5YWE2Zi1jOTllLTQ2Y2QtOGViZC1lMzRhMDg4MzRhZTQiLCJpYXQiOjE3OTc3NTgzMzYsImV4cCI6MTc5Nzc2MTkzNn0.y5Hz4WyZ93X1qpUy0IUiPk0etCt1u1yzAT6F3rfzVac`);

    ws.onopen = () => {
      if (cancelled) {
        ws.close();
        return;
      }
      setSocket(ws);
      ws.send(
        JSON.stringify({
          type: "join_room",
          roomId,
        }),
      );
    };

    return () => {
      cancelled = true;
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
      setSocket(null);
    };
  }, [roomId]);

  if(!socket)
  {
    return <div>
      Connecting to Server
    </div>
  }

  return (
    <div>
      <Canvas roomId = {roomId} socket={socket} />
    </div>
  );
}