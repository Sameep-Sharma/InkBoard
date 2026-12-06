import express from "express";
import bcrypt from "bcrypt";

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

  //if we get here, the user is authenticated
  return res.json({ message: "Signin successful" });
});


app.post("/create-room", async (req, res) => {
  const roomName = req.body.roomName;
  //TODO: Add Zod schema validation for roomName

  await prisma.room.create({
    data: {
      name: roomName,
    },
  });

  return res.json({ message: "Room created successfully" });
}); 

app.listen(8000);
