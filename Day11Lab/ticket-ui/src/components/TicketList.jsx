
import TicketCard from "./TicketCard";

function TicketList({ tickets, onTicketUpdated, onTicketDeleted }) {
  if (tickets.length === 0) {
    return <p className="empty-message">No tickets available.</p>;
  }

  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onTicketUpdated={onTicketUpdated}
          onTicketDeleted={onTicketDeleted}
        />
      ))}
    </div>
  );
}

export default TicketList;
