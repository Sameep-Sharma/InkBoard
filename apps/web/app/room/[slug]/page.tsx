import axios from "axios";
import { BACKEND_URL } from "../../config";
import { ChatRoom1 } from "../../../components/ChatRoom1";
async function getRoom(slug: string) {
  const res = await axios.get(`${BACKEND_URL}/room/${slug}`);
  return res.data.room.id;
}

export default async function ChatRoom({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const slug = (await params).slug;
  const roomId = await getRoom(slug);

  return await ChatRoom1({ id: roomId });
}
