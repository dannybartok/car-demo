export default function Home() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
      }}
    >
      <div className="bg-black/70 backdrop-blur-md rounded-2xl p-8 w-full max-w-md text-white shadow-xl">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Build Your Car
        </h1>
        <p className="text-sm text-gray-300 mb-6 text-center">
          Select your vehicle to start visualizing your build
        </p>

        <div className="space-y-4">
          <select className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-700">
            <option>Make</option>
            <option>Tesla</option>
            <option>Dodge</option>
            <option>Ford</option>
          </select>

          <select className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-700">
            <option>Model</option>
            <option>Model 3</option>
            <option>Ram 1500</option>
            <option>Mustang</option>
          </select>

          <select className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white">
            <option value="">Year</option>
              {Array.from(
              { length: new Date().getFullYear() - 1990 + 1 },
              (_, i) => new Date().getFullYear() - i
              ).map((year) => (
            <option key={year}>{year}</option>
              ))}
          </select>

          <select className="w-full p-3 rounded-lg bg-zinc-900 border border-zinc-700">
            <option>Trim</option>
            <option>Base</option>
            <option>Performance</option>
            <option>Limited</option>
          </select>

          <a
  href="/build"
  className="block text-center w-full mt-4 bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
>
  Start Build
</a>

        </div>
      </div>
    </div>
  );
}
