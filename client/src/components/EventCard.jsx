import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div className="event-card">
      <h3>{event.name}</h3>

      <p className="city">{event.location}</p>

      <span className="badge">
        {event.category}
      </span>

      <Link to={`/event/${event._id}`}>
        <button className="view-btn">
          View Details
        </button>
      </Link>
    </div>
  );
}
