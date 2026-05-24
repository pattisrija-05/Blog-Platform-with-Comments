const API_URL = import.meta.env.VITE_API_URL || "/api";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("blogUser"));
  } catch {
    return null;
  }
};

export async function apiRequest(path, options = {}) {
  const user = getStoredUser();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  if (user?.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem("blogUser");
      window.dispatchEvent(new Event("blog:logout"));
    }

    throw new Error(data.message || "Something went wrong");
  }

  return data;
}
