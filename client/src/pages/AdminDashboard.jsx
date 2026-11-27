import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Edit3, Plus, Ticket, Trash2, Users, X } from 'lucide-react';
import api, { getErrorMessage } from '../api';
import EventForm from '../components/EventForm';
import { formatDate } from '../components/EventCard';

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState('events');

  const load = async () => {
    setError('');
    try {
      const [eventResponse, bookingResponse] = await Promise.all([api.get('/events/admin/all'), api.get('/bookings/admin/all')]);
      setEvents(eventResponse.data.events); setBookings(bookingResponse.data.bookings);
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const confirmed = useMemo(() => bookings.filter((booking) => booking.status === 'confirmed'), [bookings]);
  const ticketCount = confirmed.reduce((sum, booking) => sum + booking.quantity, 0);

  const saveEvent = async (values) => {
    setBusy(true); setError('');
    try {
      if (modal?.event) await api.put(`/events/${modal.event._id}`, values);
      else await api.post('/events', values);
      setModal(null); await load();
    } catch (err) { throw new Error(getErrorMessage(err)); }
    finally { setBusy(false); }
  };
  const deleteEvent = async (event) => {
    if (!window.confirm(`Delete "${event.title}" and its bookings? This cannot be undone.`)) return;
    setError('');
    try { await api.delete(`/events/${event._id}`); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  return <main className="page-shell"><div className="container dashboard-container"><div className="dashboard-heading"><div><span className="section-kicker">EVENTIFY CONTROL ROOM</span><h1>Admin dashboard</h1><p>Create events, keep track of reservations and manage your platform.</p></div><button className="btn btn-primary" onClick={() => setModal({ event: null })}><Plus size={17} /> Create event</button></div>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="stats-row stats-three"><div className="stat-card"><span className="stat-icon"><CalendarDays size={19} /></span><div><strong>{events.length}</strong><small>Total events</small></div></div><div className="stat-card"><span className="stat-icon stat-green"><Ticket size={19} /></span><div><strong>{confirmed.length}</strong><small>Confirmed bookings</small></div></div><div className="stat-card"><span className="stat-icon stat-orange"><Users size={19} /></span><div><strong>{ticketCount}</strong><small>Tickets reserved</small></div></div></div>
    <div className="content-card"><div className="tab-bar"><button className={tab === 'events' ? 'active' : ''} onClick={() => setTab('events')}>Events ({events.length})</button><button className={tab === 'bookings' ? 'active' : ''} onClick={() => setTab('bookings')}>Bookings ({bookings.length})</button></div>
      {loading ? <div className="page-loader">Loading dashboard...</div> : tab === 'events' ? events.length ? <div className="admin-event-list">{events.map((event) => <article className="admin-event-row" key={event._id}><div className="admin-event-date"><strong>{new Date(event.date).getDate()}</strong><span>{new Date(event.date).toLocaleDateString('en-IN', { month: 'short' })}</span></div><div className="admin-event-info"><h3>{event.title}</h3><p>{event.category} <span>·</span> {event.venue}, {event.city}</p><small>{event.bookedCount} / {event.capacity} tickets reserved · {event.price === 0 ? 'Free' : `₹${event.price}`}</small></div><div className="admin-event-actions"><button className="icon-button" onClick={() => setModal({ event })} aria-label="Edit event"><Edit3 size={17} /></button><button className="icon-button danger-icon" onClick={() => deleteEvent(event)} aria-label="Delete event"><Trash2 size={17} /></button></div></article>)}</div> : <div className="empty-state"><CalendarDays size={30} /><h3>No events created</h3><p>Create your first event to get started.</p><button className="btn btn-primary" onClick={() => setModal({ event: null })}>Create event</button></div> : bookings.length ? <div className="table-wrap"><table className="data-table"><thead><tr><th>Attendee</th><th>Event</th><th>Booking code</th><th>Tickets</th><th>Amount</th><th>Status</th></tr></thead><tbody>{bookings.map((booking) => <tr key={booking._id}><td><strong>{booking.user?.name || 'Account removed'}</strong><small>{booking.user?.email || '—'}</small></td><td>{booking.event?.title || 'Event removed'}<small>{booking.event?.date ? formatDate(booking.event.date) : '—'}</small></td><td className="code-cell">{booking.bookingCode}</td><td>{booking.quantity}</td><td>{booking.totalAmount === 0 ? 'Free' : `₹${booking.totalAmount.toLocaleString('en-IN')}`}</td><td><span className={`status-pill ${booking.status}`}>{booking.status}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><Ticket size={30} /><h3>No bookings yet</h3><p>Bookings will appear here when users reserve tickets.</p></div>}
    </div>
  </div>
  {modal && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) setModal(null); }}><section className="modal-card"><div className="modal-heading"><div><span className="section-kicker">EVENT MANAGEMENT</span><h2>{modal.event ? 'Edit event' : 'Create an event'}</h2></div><button className="icon-button" onClick={() => setModal(null)} disabled={busy} aria-label="Close"><X size={20} /></button></div><EventForm initialValues={modal.event} onSubmit={saveEvent} busy={busy} onCancel={() => setModal(null)} /></section></div>}
  </main>;
}
