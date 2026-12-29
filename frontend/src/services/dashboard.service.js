const API_URL = import.meta.env.VITE_API_URL || "/api";

export const getDashboard = async () => {
  const response = await fetch(`${API_URL}/dashboard`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not load dashboard");
  return data;
};
