"use client";

import { useEffect, useState } from "react";
import { WS_URL } from "@/config";
import { Canvas } from "@/compoennets/Canvas";

export function RoomCanvas({ roomId }: { roomId: string }) {
  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    let cancelled = false;
    const ws = new WebSocket(WS_URL); // no token, guests are allowed

    ws.onopen = () => {
      if (cancelled) {
        ws.close();
        return;
      }
      ws.send(JSON.stringify({ type: "join_room", roomId })); // string id
      setSocket(ws);
    };

    return () => {
      cancelled = true;
      ws.close();
      setSocket(null);
    };
  }, [roomId]);

  if (!socket) return <div>Connecting to Server</div>;

  return <Canvas roomId={roomId} socket={socket} />;
}