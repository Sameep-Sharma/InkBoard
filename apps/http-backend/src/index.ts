import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { middleware } from "./middlewares/tokenDecoder.js";


const app = express();
app.use(express.json());

app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  //TODO: Add Zod schema validation for username and password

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
  //TODO: Add Zod schema validation for username and password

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
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });

  //if we get here, the user is authenticated
  return res.json({ token });
});

app.post("/room", middleware, async (req, res) => {
  //db call

  res.json({
    roomId: "123",
  })
});

app.listen(8000);
