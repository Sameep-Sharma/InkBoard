"use client";

import { useEffect, useRef, useState } from "react";
import { initDraw } from "@/draw";
import { WS_URL } from "@/config";
import { Canvas } from "@/compoennets/Canvas";

export function RoomCanvas({ roomId }: { roomId: string }) {
  const [socket,setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    let cancelled = false;
    const ws = new WebSocket(`${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJiNzM5YWE2Zi1jOTllLTQ2Y2QtOGViZC1lMzRhMDg4MzRhZTQiLCJpYXQiOjE3OTc3NTQ1NTQsImV4cCI6MTc5Nzc1ODE1NH0.xK0z_B8w7i30vJuovKSjO5jkmKMyNF4cpKrYroIXSWg`);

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