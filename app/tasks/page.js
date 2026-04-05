"use client";

import { useEffect, useState } from "react";
import { getUserData, saveUserData } from "../../lib/storage";

const ecoTasks = [
  { id: 1, title: "Recycle 1 plastic bottle", points: 10 },
  { id: 2, title: "Carry a reusable water bottle", points: 15 },
  { id: 3, title: "Use a cloth bag instead of plastic", points: 20 },
  { id: 4, title: "Switch off unused lights", points: 10 },
  { id: 5, title: "Avoid using a plastic straw", points: 15 },
];

export default function TasksPage() {
  const [user, setUser] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    const data = getUserData();
    setUser(data);
    setCompletedTasks(data.completedTasks || []);
  }, []);

  const handleComplete = (task) => {
    if (!user) return;
    if (completedTasks.includes(task.id)) return;

    const updatedCompleted = [...completedTasks, task.id];

    const updatedUser = {
      ...user,
      points: user.points + task.points,
      tasksCompleted: (user.tasksCompleted || 0) + 1,
      completedTasks: updatedCompleted,
    };

    saveUserData(updatedUser);
    setUser(updatedUser);
    setCompletedTasks(updatedCompleted);
  };

  if (!user) return <p className="text-center mt-10">Loading tasks...</p>;

  return (
    <main className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-8">
        🌿 Daily Eco Tasks
      </h1>

      <div className="max-w-3xl mx-auto grid gap-6">
        {ecoTasks.map((task) => {
          const done = completedTasks.includes(task.id);

          return (
            <div
              key={task.id}
              className="bg-white shadow-md rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {task.title}
                </h2>
                <p className="text-green-700 font-medium mt-2">
                  +{task.points} points
                </p>
              </div>

              <button
                onClick={() => handleComplete(task)}
                disabled={done}
                className={`mt-4 md:mt-0 px-6 py-3 rounded-lg font-semibold ${
                  done
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                {done ? "Completed ✅" : "Mark Complete"}
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
}
