export default function BuildPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="font-semibold tracking-tight">Car Demo</div>
          <a
            href="/"
            className="text-sm text-zinc-300 hover:text-white transition"
          >
            ← Back
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Viewer */}
        <div className="lg:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 min-h-[420px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold mb-2">3D Viewer Area</div>
            <div className="text-zinc-400">
              This will be your car + live part swaps.
            </div>
          </div>
        </div>

        {/* Build List */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
          <div className="text-lg font-semibold mb-3">Build List</div>
          <ul className="space-y-2 text-sm text-zinc-300">
            <li>• Wheels: (none yet)</li>
            <li>• Suspension: (none yet)</li>
            <li>• Exhaust: (none yet)</li>
          </ul>

          <button className="mt-6 w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Share Build (coming soon)
          </button>
        </div>

        {/* Parts Grid */}
        <div className="lg:col-span-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold">Popular Parts</div>
            <div className="text-sm text-zinc-400">Wheels • Lift • Exhaust</div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Black Wheels", "Silver Wheels", "Lift Kit", "Exhaust"].map(
              (item) => (
                <button
                  key={item}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-left hover:border-zinc-600 transition"
                >
                  <div className="font-medium">{item}</div>
                  <div className="text-xs text-zinc-400 mt-1">
                    Preview + add later
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
