"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getUserData } from "../../lib/storage";

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = getUserData();
    setUser(data);
  }, []);

  if (!user) return <p className="text-center mt-10">Loading dashboard...</p>;

  let level = "🌱 Beginner";
  if (user.points >= 50) level = "♻️ Eco Warrior";
  if (user.points >= 100) level = "🏆 Green Champion";
  if (user.points >= 200) level = "👑 Planet Hero";

  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        EcoRally Dashboard
      </h1>

      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
          <div className="bg-green-100 p-6 rounded-xl">
            <h2 className="text-xl font-semibold">⭐ Points</h2>
            <p className="text-3xl font-bold mt-2">{user.points}</p>
          </div>

          <div className="bg-orange-100 p-6 rounded-xl">
            <h2 className="text-xl font-semibold">🔥 Streak</h2>
            <p className="text-3xl font-bold mt-2">{user.streak} days</p>
          </div>

          <div className="bg-blue-100 p-6 rounded-xl">
            <h2 className="text-xl font-semibold">✅ Tasks Completed</h2>
            <p className="text-3xl font-bold mt-2">{user.tasksCompleted}</p>
          </div>

          <div className="bg-purple-100 p-6 rounded-xl">
            <h2 className="text-xl font-semibold">🏅 Eco Level</h2>
            <p className="text-2xl font-bold mt-2">{level}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/scan"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Scan QR
          </Link>

          <Link
            href="/tasks"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            View Tasks
          </Link>

          <Link
            href="/rewards"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            Rewards
          </Link>
        </div>
      </div>
    </main>
  );
}