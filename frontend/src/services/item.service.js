const API_URL = import.meta.env.VITE_API_URL || "/api";

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const getItems = (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.reportType) params.set("reportType", filters.reportType);
  if (filters.category) params.set("category", filters.category);
  const query = params.toString();
  return fetch(`${API_URL}/items${query ? `?${query}` : ""}`)
    .then(handleResponse);
};

export const getItem = (id) =>
  fetch(`${API_URL}/items/${id}`).then(handleResponse);

export const createItem = (item) =>
  fetch(`${API_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item)
  }).then(handleResponse);

export const updateItem = (id, updates) =>
  fetch(`${API_URL}/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates)
  }).then(handleResponse);

export const deleteItem = (id) =>
  fetch(`${API_URL}/items/${id}`, { method: "DELETE" })
    .then(handleResponse);
