import axios from "axios";
import { HTTP_BACKEND } from "@/config";
import type { Shape } from "./Game"; // CHANGED: single source of truth

export async function getExistingShapes(roomId: string): Promise<Shape[]> {
  const res = await axios.get(`${HTTP_BACKEND}/chats/${roomId}`);
  const messages: { message: string }[] = res.data.messages;

  const shapes: (Shape | null)[] = messages.map((x) => {
    try {
      const data = JSON.parse(x.message);
      return data?.shape ?? data; // supports { shape } and plain shapes
    } catch {
      return null; // CHANGED: a malformed row no longer breaks loading
    }
  });

  // CHANGED: shapes without an id (old data) are skipped
  return shapes.filter((s): s is Shape => !!s && !!s.type && !!s.id);
}