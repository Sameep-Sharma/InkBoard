"use client";

import { useEffect, useState } from "react";
import { useSocket } from "../hooks/useSocket";

type Chat = {
  id?: number;
  message: string;
};

export function ChatRoomClient({
  messages,
  id,
}: {
  messages: Chat[];
  id: number;
}) {
  const [chats, setChats] = useState(messages);
  const [currmsg, setCurrMsg] = useState("");
  const { socket, loading, error } = useSocket();

  useEffect(() => {
    if (socket && !loading) {
      socket.send(
        JSON.stringify({
          type: "join_room",
          roomId: id,
        }),
      );
      socket.onmessage = (event) => {
        const parsedData = JSON.parse(event.data);
        if (parsedData.type === "chat") {
          setChats((c) => [...c, { message: parsedData.message }]);
        }
      };
    }
  }, [socket, loading, id]);

  return (
    <div>
      {error && <p role="alert">{error}</p>}
      {chats.map((m, index) => (
        <div key={m.id ?? `message-${index}`}>{m.message}</div>
      ))}
      {chats.length === 0 && <p>No messages yet. Send the first message.</p>}
      <input
        type="text"
        value={currmsg}
        onChange={(e) => {
          setCurrMsg(e.target.value);
        }}
      ></input>
      <button
        onClick={() => {
          if (!currmsg.trim()) return;
          if (socket?.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({
              type: "chat",
              roomId: id,
              message: currmsg,
            }));
            setCurrMsg("");
          }
        }}
        disabled={loading || socket?.readyState !== WebSocket.OPEN}
      >
        Send Message
      </button>
    </div>
  );
}
