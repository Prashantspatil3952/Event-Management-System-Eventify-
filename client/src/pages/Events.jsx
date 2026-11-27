import { Search, SlidersHorizontal, CalendarDays } from 'lucide-react';
import { useEffect, useState } from 'react';
import api, { getErrorMessage } from '../api';
import EventCard from '../components/EventCard';

const categories = ['All', 'Technology', 'Music', 'Education', 'Business', 'Sports', 'Art & Culture', 'Food', 'Other'];

export default function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true); setError('');
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (category !== 'All') params.set('category', category);
      api.get(`/events?${params}`).then(({ data }) => setEvents(data.events)).catch((err) => setError(getErrorMessage(err))).finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [search, category]);
  return (
    <main className="page-shell"><div className="container">
      <div className="page-heading"><span className="section-kicker">FIND YOUR PEOPLE</span><h1>Explore events</h1><p>Discover workshops, live shows, meetups and more.</p></div>
      <div className="event-toolbar"><label className="search-box"><Search size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search events, categories or cities..." /></label><div className="filter-box"><SlidersHorizontal size={17} /><select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></div></div>
      <div className="results-line"><span>{loading ? 'Finding events...' : `${events.length} ${events.length === 1 ? 'event' : 'events'} found`}</span><span><CalendarDays size={14} /> Upcoming experiences</span></div>
      {error && <div className="alert alert-error">{error}</div>}
      {loading ? <div className="page-loader">Loading events...</div> : events.length ? <div className="event-grid">{events.map((event) => <EventCard key={event._id} event={event} />)}</div> : <div className="empty-state"><Search size={32} /><h3>No events found</h3><p>Try a different search or category.</p><button className="btn btn-outline" onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</button></div>}
    </div></main>
  );
}
