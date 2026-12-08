import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { middleware } from "./middlewares/tokenDecoder.js";
import { JWT_SECRET } from "@repo/backend-common/config";
import {
  createUserSchema,
  CreateRoomSchema,
  SignInSchema,
} from "@repo/common/types";

const app = express();
app.use(express.json());

app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const data = createUserSchema.safeParse(req.body);

  if (!data.success) {
    res.json({
      message: "Incorrect data ",
    });
    return;
  }

  if (typeof username !== "string" || typeof password !== "string") {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  //hash the password

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      username,
      hashedPassword,
    },
  });
});

app.post("/signin", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  const data = SignInSchema.safeParse(req.body);

  if (!data.success) {
    res.json({
      message: "Incorrect data ",
    });
    return;
  }

  if (typeof username !== "string" || typeof password !== "string") {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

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
  const data = CreateRoomSchema.safeParse(req.body);

  if (!data.success) {
    res.json({
      message: "Incorrect data ",
    });
    return;
  }
  //db call

  res.json({
    roomId: "123",
  });
});

app.listen(8000);
