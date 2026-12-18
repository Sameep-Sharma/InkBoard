import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { middleware } from "./middlewares/tokenDecoder.js";
import { JWT_SECRET } from "@repo/backend-common/config";
import {
  createUserSchema,
  CreateRoomSchema,
  RoomIdSchema,
  SignInSchema,
} from "@repo/common/types";
import { prisma } from "@repo/db/client";
import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());

app.post("/signup", async (req, res) => {
  const parsedData = createUserSchema.safeParse(req.body);

  if (!parsedData.success) {
    return res.status(400).json({
      message: "Incorrect data ",
    });
  }

  const { username, email, password, name } = parsedData.data;

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: {
        username,
        email,
        name,
        hashedPassword,
      },
    });
  } catch (error: any) {
    res.status(411).json({
      message: error.message,
    });
    return;
  }
  return res.status(201).json({ message: "User Created" });
});

app.post("/signin", async (req, res) => {
  const data = SignInSchema.safeParse(req.body);

  if (!data.success) {
    return res.status(400).json({
      message: "Incorrect data ",
    });
  }

  const { username, password } = data.data;

  //check if user exists
  const user = await prisma.user.findUnique({
    where: {
      username,
    },
  });

  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  //check if password is correct
  if (!(await bcrypt.compare(password, user.hashedPassword))) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  //generate and return a jwt token
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, {
    expiresIn: "1h",
  });

  //if we get here, the user is authenticated
  return res.json({ token });
});

app.post("/room", middleware, async (req, res) => {
  const parsedData = CreateRoomSchema.safeParse(req.body);

  if (!parsedData.success) {
    res.json({
      message: "Incorrect data ",
    });
    return;
  }
  //@ts-ignore
  const userId = req.userId;
  try {
    const room = await prisma.room.create({
      data: {
        slug: parsedData.data.name,
        adminId: userId,
      },
    });
    res.json({
      roomId: room.id,
    });
  } catch (error) {
    res.json({
      message: "Room already exists",
    });
  }
});

app.get("/chats/:roomId", async (req, res) => {
  const parsedRoomId = RoomIdSchema.safeParse(req.params.roomId);
  if (!parsedRoomId.success) {
    return res.status(400).json({ message: "Invalid roomId" });
  }

  const messages = await prisma.chat.findMany({
    where: {
      roomId: parsedRoomId.data,
    },
    orderBy: {
      id: "desc",
    },
    take: 50,
  });

  return res.json({
    messages: messages.reverse(),
  });
});

app.get("/room/:slug", async (req, res) => {
  const slug = req.params.slug;
  const room = await prisma.room.findFirst({
    where: {
      slug,
    },
  });

  res.json({
    room,
  });
});

app.listen(8000);
