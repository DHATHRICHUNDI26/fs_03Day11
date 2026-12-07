
const API_URL = "http://127.0.0.1:8000";

// Fetch all tickets
export async function getTickets() {
  const response = await fetch(`${API_URL}/tickets`);

  if (!response.ok) {
    throw new Error("Failed to fetch tickets");
  }

  return response.json();
}

// Fetch a single ticket
export async function getTicketById(id) {
  const response = await fetch(`${API_URL}/tickets/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch ticket");
  }

  return response.json();
}

// Create a ticket

export async function createTicket(ticketData) {
  const response = await fetch(`${API_URL}/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ticketData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to create ticket");
  }

  return response.json();
}


// Update a ticket
export async function updateTicket(id, updates) {
  const response = await fetch(`${API_URL}/tickets/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error("Failed to update ticket");
  }

  return response.json();
}

// Delete a ticket
// Delete a ticket
export async function deleteTicket(id) {
  const response = await fetch(`${API_URL}/tickets/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const errorText = await response.text();

    let message = errorText;

    try {
      const errorData = JSON.parse(errorText);
      message = errorData.detail || errorText;
    } catch {
      // Keep the original response text
    }

    throw new Error(
      `Delete failed (${response.status}): ${message || response.statusText}`
    );
  }
}
