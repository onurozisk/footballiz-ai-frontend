const players = [
  { _id: "1", player: "Lionel Messi", squad: "Inter Miami", position: "FW" },
  { _id: "2", player: "Cristiano Ronaldo", squad: "Al Nassr", position: "FW" },
  { _id: "3", player: "Kevin De Bruyne", squad: "Man City", position: "MF" },
];



export default function HomePage() {
  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-blue-800 mb-2">Footbaliz</h1>
      <p className="text-lg text-gray-600 mb-6">
        Analyze and compare football players with AI insights.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-4">Players</h2>
      <ul>
        {players.map((p) => (
          <li key={p._id} className="mb-2 p-3 rounded shadow hover:bg-gray-100 transition">
            <span className="font-medium">{p.player}</span>
            <span className="text-gray-500 ml-2">({p.position})</span>
            <span className="ml-2">{p.squad}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}