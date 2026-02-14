import { useEffect, useState } from "react";
import { api } from "../services/api";
import EventCard from "../components/EventCard";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    api
      .get("/events?search=" + search)
      .then(res => setEvents(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

  }, [search]);

  return (
    <div className="page">
      
      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="🔍 Search events..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📦 Loading */}
      {loading && (
        <p className="status-text">Loading events...</p>
      )}

      {/* ❌ Empty */}
      {!loading && events.length === 0 && (
        <p className="status-text">No events found</p>
      )}

      {/* 🧱 Grid */}
      <div className="events-grid">
        {events.map(event => (
          <EventCard
            key={event._id}
            event={event}
          />
        ))}
      </div>

    </div>
  );
}
