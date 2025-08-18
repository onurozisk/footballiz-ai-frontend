import Player from "@/components/Intro"; // or HeroMinimal
import Features from "@/components/Features";
import { PlayerCard } from "@/components/PlayerCard"; // from earlier

export default async function HomePage() {
  const hotPlayers = [
    { id: "haaland", name: "Erling Haaland", club: "Man City" },
    { id: "bellingham", name: "Jude Bellingham", club: "Real Madrid" },
    { id: "mbappe", name: "Kylian Mbappé", club: "Real Madrid" },
    { id: "palmer", name: "Cole Palmer", club: "Chelsea" },
  ];

  return (
    <main>
      <Player />
      <Features />

      {/* Hot Players */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold">Hot Players</h2>
          <a href="/players" className="text-sm text-blue-700 hover:underline">See all</a>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {hotPlayers.map((p) => <PlayerCard key={p.id} player={p} />)}
        </div>
      </section>
    </main>
  );
}
