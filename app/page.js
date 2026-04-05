import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center px-4">
      <h1 className="text-5xl font-bold text-green-700 mb-4">EcoRally</h1>

      <p className="text-lg text-gray-700 mb-8 text-center max-w-md">
        Recycle more, earn rewards, and protect the environment.
      </p>

      <Link
        href="/scan"
        className="bg-green-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition"
      >
        Scan Dustbin QR
      </Link>
    </main>
  );
}