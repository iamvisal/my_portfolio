import Image from "next/image";
import { getTechnologyIcon } from "@/data/technology-icons";

export function TechIcon({ name }: { name: string }) {
  const src = getTechnologyIcon(name);

  if (!src) return null;

  return <Image src={src} alt="" width={16} height={16} className="size-4 shrink-0" />;
}
