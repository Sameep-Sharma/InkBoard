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

export const RoomIdSchema = z
  .union([z.number(), z.string().regex(/^\d+$/).transform(Number)])
  .pipe(z.number().int().positive());

export const WsMessageSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("join_room"),
    roomId: RoomIdSchema,
  }),
  z.object({
    type: z.literal("leave_room"),
    roomId: RoomIdSchema,
  }),
  z.object({
    type: z.literal("chat"),
    roomId: RoomIdSchema,
    message: z.string().min(1),
  }),
]);