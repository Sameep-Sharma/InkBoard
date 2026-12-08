import { WebSocketServer } from "ws";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

const wss = new WebSocketServer({ port: 5000 });

wss.on("connection", function connection(ws, request) {
  const url = request.url;
  if (!url) {
    return;
  }

  const queryParams = new URLSearchParams(url.split("?")[1]);
  const token = queryParams.get("token");
  if (!token) {
    ws.close();
    return;
  }

  const jwtSecret = JWT_SECRET;
  if (!jwtSecret) {
    ws.close();
    return;
  }

  const decoded = jwt.verify(token, jwtSecret);
  if(typeof decoded === "string") {
    ws.close();
    return;
  }
  if (!decoded || !decoded.userId) {
    ws.close();
    return;
  }

  ws.on("message", function message(data) {
    ws.send("pong");
  });
});
