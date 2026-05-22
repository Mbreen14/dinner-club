const members = [
  "Matt Breen", "Pat Cole", "Dan Clune", "Eric Schlager", "Bill Barrett",
  "Ryan Paine", "Joe Burm", "Tom Quinn", "Nick Scott", "James Long",
  "Chris Allen", "Tom Finkensteadt", "Brian Thompson"
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-lg mx-auto mt-20">
        <h1 className="text-5xl font-bold tracking-tight">🍽️ Dinner Club</h1>
        <p className="mt-4 text-gray-400 text-lg">
          Quarterly dinners. Anonymous host. AI-picked restaurants.
        </p>
        <div className="mt-10 bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-4">The Group</p>
          {members.map((name) => (
            <div key={name} className="py-2 border-b border-gray-800 last:border-0">
              {name}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}