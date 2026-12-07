
import { useState, useEffect } from "react";
import { getTickets } from "./services/ticketService";
import TicketList from "./components/TicketList";
import TicketForm from "./components/TicketForm";
import "./App.css";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  useEffect(() => {
    async function fetchTickets() {
      try {
        const data = await getTickets();
        setTickets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, []);
function handleTicketUpdated(updatedTicket) {
  setTickets((previousTickets) =>
    previousTickets.map((ticket) =>
      ticket.id === updatedTicket.id ? updatedTicket : ticket
    )
  );
}
function handleTicketDeleted(deletedId) {
  setTickets((previousTickets) =>
    previousTickets.filter((ticket) => ticket.id !== deletedId)
  );
}
  // Filter tickets based on status and priority
  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus =
      statusFilter === "all" ||
      ticket.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" ||
      ticket.priority === priorityFilter;

    return matchesStatus && matchesPriority;
  });

  return (
    <div className="app">
      <header className="dashboard-header">
        <h1>Ticket Management System</h1>
        <p>Manage and track support tickets</p>
      </header>

      <main>
        <TicketForm
          onTicketCreated={(newTicket) =>
            setTickets((previousTickets) => [
              newTicket,
              ...previousTickets,
            ])
          }
        />

        <h2>All Tickets</h2>

        <div className="filter-container">
          <div>
            <label>Status: </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div>
            <label>Priority: </label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        <p className="ticket-count">
  Showing {filteredTickets.length} of {tickets.length} tickets
</p>

{loading && <p>Loading tickets...</p>}

{error && <p className="error-message">{error}</p>}

{!loading && !error && (
  <TicketList
    tickets={filteredTickets}
    onTicketUpdated={handleTicketUpdated}
    onTicketDeleted={handleTicketDeleted}
  />
)}
      </main>
    </div>
  );
}

export default App;
