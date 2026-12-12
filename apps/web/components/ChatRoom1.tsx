import axios from "axios"
import { BACKEND_URL } from "../app/config"
import { ChatRoomClient } from "./ChatRoomClient"

async function getChats(roomId:number)
{
  const res= await axios.get(`${BACKEND_URL}/chats/${roomId}`)
  return res.data.messages
}

export async function ChatRoom1({id}:{
  id:number
}){
  const messages = await getChats(id)
  return <ChatRoomClient id={id} messages={messages}/>
} 