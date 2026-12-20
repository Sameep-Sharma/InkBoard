import axios from "axios";
import { HTTP_BACKEND } from "@/config";

type Shape =
  | {
      type: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | {
      type: "circle";
      centx: number;
      centy: number;
      radius: number;
    } |{
      type:"stroke";
      startX:number;
      startY:number;
      endX:number;
      endY:number
    };

export async function getExistingShapes(roomId: string) {
  const res = await axios.get(`${HTTP_BACKEND}/chats/${roomId}`);
  const messages = res.data.messages;

  const shapes = messages.map((x: { message: string }) => {
    const messageData = JSON.parse(x.message);
    return messageData?.shape ?? messageData;
  });
  return shapes.filter(
    (shape: Shape | undefined) => shape && shape.type
  );
}