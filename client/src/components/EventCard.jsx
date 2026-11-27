import { ArrowUpRight, CalendarDays, MapPin, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function EventCard({ event }) {
  const remaining = Math.max(0, event.capacity - event.bookedCount);
  return (
    <article className="event-card">
      <div className="event-image" style={event.imageUrl ? { backgroundImage: `linear-gradient(180deg, transparent, rgba(15,23,42,.52)), url("${event.imageUrl}")` } : undefined}>
        {!event.imageUrl && <div className="image-placeholder"><CalendarDays size={38} /><span>YOUR NEXT EXPERIENCE</span></div>}
        <span className="category-pill">{event.category}</span>
      </div>
      <div className="event-card-body">
        <div className="event-date"><CalendarDays size={15} /> {formatDate(event.date)} <span>·</span> {event.startTime}</div>
        <h3>{event.title}</h3>
        <p className="event-location"><MapPin size={15} /> {event.venue}, {event.city}</p>
        <div className="event-card-bottom">
          <div><strong>{event.price === 0 ? 'Free' : `₹${event.price.toLocaleString('en-IN')}`}</strong><small><Ticket size={13} /> {remaining} tickets left</small></div>
          <Link className="round-link" to={`/events/${event._id}`} aria-label={`View ${event.title}`}><ArrowUpRight size={19} /></Link>
        </div>
      </div>
    </article>
  );
}
