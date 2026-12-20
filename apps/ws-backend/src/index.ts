import { WebSocketServer, type WebSocket } from "ws";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import { WsMessageSchema } from "@repo/common/types";
import { prisma } from "@repo/db/client";

interface User {
  ws: WebSocket;
  rooms: string[]; // CHANGED: number[] -> string[]
  userId: string | null; // CHANGED: guests have no userId
}

const users: User[] = [];

const wss = new WebSocketServer({ port: 5000 });

function checkUser(token: string): string | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (typeof decoded === "string") return null;

    if (!decoded || !decoded.userId) return null;

    return decoded.userId;
  } catch (error) {
    return null;
  }
}
function isMember(ws: WebSocket, roomId: string) {
  const u = users.find((x) => x.ws === ws);
  return !!u && u.rooms.includes(roomId);
}

function broadcast(roomId: string, payload: object, except: WebSocket) {
  const data = JSON.stringify(payload);
  users.forEach((u) => {
    if (u.ws !== except && u.rooms.includes(roomId)) u.ws.send(data);
  });
}

wss.on("connection", function connection(ws, request) {
  const url = request.url ?? "";

  const queryParams = new URLSearchParams(url.split("?")[1]);
  const token = queryParams.get("token");

  // CHANGED: no token (or an invalid one) means guest instead of closing
  const userId = token ? checkUser(token) : null;

  users.push({
    userId,
    rooms: [],
    ws,
  });

  // CHANGED: remove the user when the socket closes (it was never cleaned up before)
  ws.on("close", () => {
    const index = users.findIndex((x) => x.ws === ws);
    if (index !== -1) users.splice(index, 1);
  });

  ws.on("message", async function message(data) {
    let parsedData;
    try {
      const raw = typeof data === "string" ? data : data.toString();
      const result = WsMessageSchema.safeParse(JSON.parse(raw));
      if (!result.success) {
        return;
      }
      parsedData = result.data;
    } catch {
      return;
    }

    if (parsedData.type === "join_room") {
      const user = users.find((x) => x.ws === ws);
      if (!user) return;

      // CHANGED: only allow joining rooms that exist
      try {
        const room = await prisma.room.findUnique({
          where: { id: parsedData.roomId },
        });
        if (!room) return;
      } catch {
        return;
      }

      if (!user.rooms.includes(parsedData.roomId)) {
        user.rooms.push(parsedData.roomId);
      }
    }

    if (parsedData.type === "leave_room") {
      const user = users.find((x) => x.ws === ws);
      if (user) {
        user.rooms = user.rooms.filter((x) => x !== parsedData.roomId);
      }
    }

    if (parsedData.type === "chat") {
      const { roomId, message, shapeId } = parsedData;
      if (!isMember(ws, roomId)) return;

      try {
        await prisma.chat.create({
          data: { roomId, message, shapeId, userId }, // CHANGED: shapeId
        });
      } catch {
        return;
      }
      broadcast(roomId, { type: "chat", message, roomId }, ws);
    }
    if (parsedData.type === "update_shape") {
      const { roomId, shapeId, message } = parsedData;
      if (!isMember(ws, roomId)) return;
      try {
        await prisma.chat.updateMany({
          where: { roomId, shapeId },
          data: { message },
        });
      } catch {
        return;
      }
      broadcast(roomId, { type: "update_shape", roomId, shapeId, message }, ws);
    }
    if (parsedData.type === "delete_shape") {
      const { roomId, shapeId } = parsedData;
      if (!isMember(ws, roomId)) return;
      try {
        await prisma.chat.deleteMany({ where: { roomId, shapeId } });
      } catch {
        return;
      }
      broadcast(roomId, { type: "delete_shape", roomId, shapeId }, ws);
    }

    if (parsedData.type === "clear") {
      const { roomId } = parsedData;
      if (!isMember(ws, roomId)) return;
      try {
        await prisma.chat.deleteMany({ where: { roomId } });
      } catch {
        return;
      }
      broadcast(roomId, { type: "clear", roomId }, ws);
    }
  });
});
