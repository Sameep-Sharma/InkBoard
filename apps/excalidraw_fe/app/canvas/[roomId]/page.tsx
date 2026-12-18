import { Suspense } from "react";
import { RoomCanvas } from "@/compoennets/RoomCanvas"
 
interface CanvasPageProps {
  params: Promise<{
    roomId: string;
  }>;
}

export default function CanvasPage({ params }: CanvasPageProps) {
  return (
    <Suspense fallback={<div>Loading Canvas...</div>}>
      <CanvasRoom params={params} />
    </Suspense>
  );
}

async function CanvasRoom({ params }: CanvasPageProps) {
  const { roomId } = await params;

  return <RoomCanvas roomId={roomId} />;
}