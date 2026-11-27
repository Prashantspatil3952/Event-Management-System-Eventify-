import { useEffect, useState } from 'react';
import { CalendarDays, MapPin, Ticket, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage } from '../api';
import { formatDate } from '../components/EventCard';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const load = () => api.get('/bookings/my').then(({ data }) => setBookings(data.bookings)).catch((err) => setError(getErrorMessage(err))).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const cancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    setBusyId(id); setError('');
    try { await api.patch(`/bookings/${id}/cancel`); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
    finally { setBusyId(''); }
  };
  const confirmed = bookings.filter((booking) => booking.status === 'confirmed');
  return <main className="page-shell"><div className="container dashboard-container"><div className="dashboard-heading"><div><span className="section-kicker">YOUR EVENT SPACE</span><h1>My bookings</h1><p>All your upcoming plans, together in one place.</p></div><Link to="/events" className="btn btn-primary">Explore events</Link></div>
    <div className="stats-row"><div className="stat-card"><span className="stat-icon"><Ticket size={19} /></span><div><strong>{bookings.length}</strong><small>Total bookings</small></div></div><div className="stat-card"><span className="stat-icon stat-green"><CalendarDays size={19} /></span><div><strong>{confirmed.length}</strong><small>Active bookings</small></div></div></div>
    {error && <div className="alert alert-error">{error}</div>}
    <div className="content-card"><div className="content-card-heading"><div><h2>Booking history</h2><p>Check your ticket details and booking status.</p></div></div>
      {loading ? <div className="page-loader">Loading bookings...</div> : bookings.length ? <div className="booking-list">{bookings.map((booking) => <article className="booking-row" key={booking._id}><div className="booking-event-icon"><CalendarDays size={23} /></div><div className="booking-event-info"><h3>{booking.event?.title || 'Event removed'}</h3><p><CalendarDays size={14} /> {booking.event?.date ? formatDate(booking.event.date) : '—'} <span>·</span> <MapPin size={14} /> {booking.event?.city || '—'}</p><small>Booking code: <strong>{booking.bookingCode}</strong> · {booking.quantity} ticket(s)</small></div><div className="booking-row-side"><strong>{booking.totalAmount === 0 ? 'Free' : `₹${booking.totalAmount.toLocaleString('en-IN')}`}</strong><span className={`status-pill ${booking.status}`}>{booking.status}</span>{booking.status === 'confirmed' && <button className="cancel-link" disabled={busyId === booking._id} onClick={() => cancel(booking._id)}><XCircle size={14} /> {busyId === booking._id ? 'Cancelling...' : 'Cancel'}</button>}</div></article>)}</div> : <div className="empty-state"><Ticket size={32} /><h3>No bookings yet</h3><p>Find an event you like and reserve your place.</p><Link to="/events" className="btn btn-primary">Browse events</Link></div>}
    </div>
  </div></main>;
}
