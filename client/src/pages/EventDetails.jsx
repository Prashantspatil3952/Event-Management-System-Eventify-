import { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, Clock3, MapPin, Minus, Plus, Ticket } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../api';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../components/EventCard';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/events/${id}`).then(({ data }) => setEvent(data.event)).catch((err) => setError(getErrorMessage(err))).finally(() => setLoading(false));
  }, [id]);

  const book = async () => {
    if (!user) return navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
    setBusy(true); setError(''); setMessage('');
    try {
      const { data } = await api.post(`/bookings/${id}`, { quantity });
      setMessage(`Booking confirmed! Your booking code is ${data.booking.bookingCode}.`);
      const refreshed = await api.get(`/events/${id}`); setEvent(refreshed.data.event);
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setBusy(false); }
  };

  if (loading) return <main className="page-shell"><div className="page-loader">Loading event...</div></main>;
  if (error && !event) return <main className="page-shell"><div className="container"><div className="alert alert-error">{error}</div><Link to="/events" className="text-link">Back to events</Link></div></main>;
  const remaining = event ? Math.max(0, event.capacity - event.bookedCount) : 0;
  return <main className="page-shell"><div className="container detail-container"><Link to="/events" className="back-link"><ArrowLeft size={16} /> All events</Link>
    {event && <div className="detail-layout"><section className="detail-main"><div className="detail-cover" style={event.imageUrl ? { backgroundImage: `linear-gradient(180deg,rgba(15,23,42,.05),rgba(15,23,42,.5)),url("${event.imageUrl}")` } : undefined}>{!event.imageUrl && <div className="image-placeholder"><CalendarDays size={56} /><span>EVENTIFY EXPERIENCE</span></div>}<span className="category-pill">{event.category}</span></div><div className="detail-copy"><span className="section-kicker">SAVE YOUR SPOT</span><h1>{event.title}</h1><p className="detail-description">{event.description}</p><div className="detail-info-grid"><div><CalendarDays size={19} /><span><small>DATE</small><strong>{formatDate(event.date)}</strong></span></div><div><Clock3 size={19} /><span><small>TIME</small><strong>{event.startTime} – {event.endTime}</strong></span></div><div><MapPin size={19} /><span><small>LOCATION</small><strong>{event.venue}, {event.city}</strong></span></div><div><Ticket size={19} /><span><small>AVAILABILITY</small><strong>{remaining} tickets left</strong></span></div></div></div></section>
      <aside className="booking-panel"><span className="section-kicker">TICKETS & BOOKING</span><div className="booking-price">{event.price === 0 ? 'Free' : `₹${event.price.toLocaleString('en-IN')}`}<small> / per ticket</small></div><p className="booking-hint">{remaining > 0 ? `${remaining} tickets remaining` : 'This event is fully booked'}</p>{user?.role === 'admin' ? <div className="alert alert-info">Admin accounts manage events and do not book tickets.</div> : <><label className="field">Number of tickets<div className="quantity-control"><button type="button" aria-label="Decrease tickets" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}><Minus size={16} /></button><strong>{quantity}</strong><button type="button" aria-label="Increase tickets" onClick={() => setQuantity(Math.min(10, remaining, quantity + 1))} disabled={quantity >= 10 || quantity >= remaining}><Plus size={16} /></button></div></label><div className="booking-total"><span>Total</span><strong>{event.price * quantity === 0 ? 'Free' : `₹${(event.price * quantity).toLocaleString('en-IN')}`}</strong></div><button className="btn btn-primary btn-full" onClick={book} disabled={busy || remaining < 1}>{busy ? 'Booking...' : user ? 'Confirm booking' : 'Log in to book'}</button></>}{message && <div className="alert alert-success">{message} <Link to="/dashboard">View bookings</Link></div>}{error && <div className="alert alert-error">{error}</div>}<small className="booking-footnote">No payment gateway is connected. This project records your ticket reservation only.</small></aside></div>}
  </div></main>;
}
