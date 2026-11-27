import { ArrowRight, CalendarCheck, Compass, ShieldCheck, Ticket, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api';
import EventCard from '../components/EventCard';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/events?upcoming=true&limit=3').then(({ data }) => setEvents(data.events)).catch((err) => setError(getErrorMessage(err)));
  }, []);
  return (
    <>
      <section className="hero-section">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="container hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> MAKE PLANS. MAKE MEMORIES.</div>
          <h1>Good things happen<br /><span>when we get together.</span></h1>
          <p>Discover experiences, meet your people, and book a place at the events that matter to you.</p>
          <div className="hero-actions"><Link className="btn btn-light btn-large" to="/events">Explore events <ArrowRight size={18} /></Link><Link className="hero-secondary" to="/register">Create your free account</Link></div>
          <div className="hero-note"><span><Users size={16} /> Community experiences</span><span><ShieldCheck size={16} /> Simple & secure booking</span></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-circle circle-back" /><div className="art-circle circle-front"><CalendarCheck size={70} strokeWidth={1.25} /><span>YOUR NEXT<br />GREAT STORY</span></div><div className="floating-tag tag-one"><Ticket size={15} /> Book your spot</div><div className="floating-tag tag-two"><span className="tag-dot" /> Something exciting awaits</div></div>
      </section>
      <section className="container feature-strip">
        <div><span className="feature-icon"><Compass size={20} /></span><div><strong>Find your next thing</strong><small>Explore events by interest</small></div></div>
        <div><span className="feature-icon"><Ticket size={20} /></span><div><strong>Book in a few clicks</strong><small>Easy, clear reservations</small></div></div>
        <div><span className="feature-icon"><CalendarCheck size={20} /></span><div><strong>Keep plans together</strong><small>All bookings in one place</small></div></div>
      </section>
      <section className="container section-block">
        <div className="section-heading"><div><span className="section-kicker">UPCOMING EXPERIENCES</span><h2>Events worth showing up for</h2><p>See what is happening next in your community.</p></div><Link className="text-link" to="/events">View all events <ArrowRight size={17} /></Link></div>
        {error ? <div className="alert alert-error">{error}</div> : events.length ? <div className="event-grid">{events.map((event) => <EventCard key={event._id} event={event} />)}</div> : <div className="empty-state"><CalendarCheck size={30} /><h3>New events are on the way</h3><p>Check back soon for something exciting.</p></div>}
      </section>
      <section className="bottom-cta"><div className="container cta-inner"><div><span className="section-kicker">HAVE SOMETHING TO SHARE?</span><h2>Bring people together.</h2><p>Our admin team can publish events and manage reservations in one simple place.</p></div><Link to="/login" className="btn btn-light">Go to dashboard <ArrowRight size={18} /></Link></div></section>
      <footer className="footer"><div className="container footer-inner"><Link className="brand" to="/"><span className="brand-icon"><CalendarCheck size={18} /></span> eventify</Link><span>© {new Date().getFullYear()} Eventify · A student project</span></div></footer>
    </>
  );
}
