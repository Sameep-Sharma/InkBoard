import { LucideIcon } from "lucide-react";

export function IconButton({
  icon: Icon,
  onClick,
  active,
}: {
  icon: LucideIcon;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-full border p-2 text-white ${
        active ? "bg-violet-600" : "bg-black hover:bg-gray-600"
      }`}
    >
      <Icon className="h-5 w-5" />
    </div>
  );
}