import z from "zod";

export const createUserSchema = z.object({
  username: z.string().min(3).max(20),
  email: z.string().email(),
  password: z.string().min(6).max(20),
  name: z.string().min(1).max(50),
})

export const SignInSchema = z.object({
  username: z.string().min(3).max(20),
  password: z.string().min(6).max(20),
})

export const CreateRoomSchema = z.object({
  name: z.string().min(1).max(50),
})