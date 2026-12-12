import { useEffect, useState } from "react";
import { WS_URL } from "../app/config";

export function useSocket() {
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState<WebSocket>();
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Sign in before connecting to chat.");
      setLoading(false);
      return;
    }

    const ws = new WebSocket(`${WS_URL}?token=${encodeURIComponent(token)}`);
    let active = true;
    let connected = false;

    ws.onopen = () => {
      connected = true;
      setError("");
      setLoading(false);
      setSocket(ws);
    };
    ws.onerror = () => {
      setError("Could not connect to the chat server.");
      setLoading(false);
    };
    ws.onclose = () => {
      setSocket(undefined);
      if (active) {
        setLoading(false);
        setError(
          connected
            ? "Chat server disconnected."
            : "Chat server rejected the connection. Please sign in again.",
        );
      }
    };

    return () => {
      active = false;
      ws.close();
    };
  }, []);

  return { socket, loading, error };
}