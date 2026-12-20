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

export const RoomIdSchema = z.string().regex(/^[a-f0-9]{16}$/);
const ShapeIdSchema = z.string().min(1).max(64); // CHANGED

export const WsMessageSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("join_room"), roomId: RoomIdSchema }),
  z.object({ type: z.literal("leave_room"), roomId: RoomIdSchema }),
  z.object({
    type: z.literal("chat"),
    roomId: RoomIdSchema,
    message: z.string().max(200_000),
    shapeId: ShapeIdSchema, // CHANGED
  }),
  // CHANGED: everything below is new
  z.object({
    type: z.literal("update_shape"),
    roomId: RoomIdSchema,
    shapeId: ShapeIdSchema,
    message: z.string().max(200_000),
  }),
  z.object({
    type: z.literal("delete_shape"),
    roomId: RoomIdSchema,
    shapeId: ShapeIdSchema,
  }),
  z.object({ type: z.literal("clear"), roomId: RoomIdSchema }),
]);