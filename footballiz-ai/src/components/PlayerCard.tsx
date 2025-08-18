// app/components/PlayerCard.tsx
import Image from "next/image";
import Link from "next/link";

type Player = {
  id: string;
  name: string;
  club: string;
  img?: string;
};

export function PlayerCard({ player }: { player: Player }) {
  return (
    <Link
      href={`/player/${player.id}`}
      className="group rounded-2xl border p-3 shadow-sm hover:shadow-md transition-shadow bg-white"
    >
      {/* Player image */}
      <div className="aspect-square overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={player.img || "/player-default.png"}
          alt={player.name}
          width={400}
          height={400}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Player info */}
      <div className="mt-3">
        <div className="font-semibold">{player.name}</div>
        <div className="text-sm text-gray-500">{player.club}</div>
      </div>
    </Link>
  );
}