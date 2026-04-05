export const defaultUserData = {
  name: "Divya",
  points: 120,
  streak: 3,
  weeklyTasks: 2,
  rank: 4,
};

export function getUserData() {
  if (typeof window === "undefined") return defaultUserData;

  const data = localStorage.getItem("ecorally-user");
  return data ? JSON.parse(data) : defaultUserData;
}

export function saveUserData(data) {
  if (typeof window === "undefined") return;
  localStorage.setItem("ecorally-user", JSON.stringify(data));
}