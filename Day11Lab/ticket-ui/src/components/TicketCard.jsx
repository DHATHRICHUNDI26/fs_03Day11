
import { useState } from "react";
import {
  getTicketById,
  updateTicket,
  deleteTicket,
} from "../services/ticketService";
import CommentList from "./comments/CommentList";
import CommentForm from "./comments/CommentForm";
function TicketCard({ ticket, onTicketUpdated , onTicketDeleted }) {
  const [showDetails, setShowDetails] = useState(false);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [commentRefresh, setCommentRefresh] = useState(0);

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: ticket.title,
    description: ticket.description,
    status: ticket.status,
    priority: ticket.priority,
  });

  async function handleViewDetails() {
    if (showDetails) {
      setShowDetails(false);
      return;
    }

    setShowDetails(true);

    if (details) return;

    try {
      setLoading(true);
      setError("");

      const data = await getTicketById(ticket.id);
      setDetails(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }
 async function handleDelete() {
  const confirmed = window.confirm(
    `Are you sure you want to delete ticket #${ticket.id}?`
  );

  if (!confirmed) return;

  try {
    setError("");

    await deleteTicket(ticket.id);

    onTicketDeleted(ticket.id);
  } catch (err) {
    setError(err.message);
  }
}
  async function handleUpdate(e) {
    e.preventDefault();
    setError("");

    try {
      const updatedTicket = await updateTicket(
        ticket.id,
        formData
      );

      onTicketUpdated(updatedTicket);
      setDetails(updatedTicket);
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="ticket-card">
      <div className="ticket-header">
        <h3>{ticket.title}</h3>

        <span className={`priority ${ticket.priority}`}>
          {ticket.priority}
        </span>
      </div>

      <p>{ticket.description}</p>

      <div className="ticket-footer">
        <span>Status: {ticket.status}</span>
        <span>Ticket ID: #{ticket.id}</span>
      </div>

      <button onClick={handleViewDetails}>
        {showDetails ? "Hide Details" : "View Details"}
      </button>

      <button onClick={() => setIsEditing(!isEditing)}>
        {isEditing ? "Cancel Edit" : "Edit Ticket"}
      </button>
      <button onClick={handleDelete} className="delete-button">
  Delete Ticket
</button>

      {loading && <p>Loading details...</p>}

      {error && <p className="error-message">{error}</p>}

      {showDetails && details && (
  <div className="ticket-details">
    <h4>Ticket Details</h4>

    <p><strong>ID:</strong> {details.id}</p>
    <p><strong>Title:</strong> {details.title}</p>
    <p><strong>Description:</strong> {details.description}</p>
    <p><strong>Status:</strong> {details.status}</p>
    <p><strong>Priority:</strong> {details.priority}</p>
    <p><strong>User ID:</strong> {details.user_id}</p>

    <hr />

    <CommentList
      ticketId={ticket.id}
      refreshTrigger={commentRefresh}
    />

    <CommentForm
      ticketId={ticket.id}
      onCommentAdded={() =>
        setCommentRefresh((previous) => previous + 1)
      }
    />
  </div>
)}

      {isEditing && (
        <div className="edit-form">
          <h4>Edit Ticket</h4>

          <form onSubmit={handleUpdate}>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>

            <button type="submit">Save Changes</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default TicketCard;
