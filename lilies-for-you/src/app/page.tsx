import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white">
      <div className="max-w-2xl mx-auto px-6 py-16 sm:py-24 text-center space-y-12">
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">
            lilies for you
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-lg mx-auto leading-relaxed">
            Create a gentle pixel bouquet with a short message to share with someone you cherish.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            href="/builder"
            className="px-8 py-4 bg-gradient-to-r from-pink-300 to-pink-400 rounded-full font-semibold text-white hover:shadow-lg transition-all transform hover:scale-105"
          >
            🌸 Create Bouquet
          </Link>
          <Link
            href="/preview"
            className="px-8 py-4 bg-gradient-to-r from-purple-200 to-purple-300 rounded-full font-semibold text-gray-800 hover:shadow-lg transition-all transform hover:scale-105"
          >
            👁️ Preview Last
          </Link>
        </div>

        <div className="pt-12 text-sm text-gray-500">
          <p>Choose from rose, lily, sunflower, tulip, or daisy</p>
        </div>
      </div>
    </div>
  );
}
