
const API_URL = "http://127.0.0.1:8000";

// Fetch comments for a ticket
export async function getComments(ticketId) {
  const response = await fetch(
    `${API_URL}/tickets/${ticketId}/comments`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch comments");
  }

  return response.json();
}

// Create a comment
export async function createComment(ticketId, commentData) {
  const response = await fetch(
    `${API_URL}/tickets/${ticketId}/comments`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commentData),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to create comment");
  }

  return response.json();
}
