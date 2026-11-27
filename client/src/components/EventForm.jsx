import { useEffect, useState } from 'react';

const emptyForm = {
  title: '', description: '', category: 'Technology', venue: '', city: '', date: '',
  startTime: '10:00', endTime: '17:00', price: 0, capacity: 50, imageUrl: ''
};

export default function EventForm({ initialValues, onSubmit, busy, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialValues) setForm({
      ...emptyForm,
      ...initialValues,
      date: initialValues.date ? new Date(initialValues.date).toISOString().slice(0, 10) : ''
    });
  }, [initialValues]);

  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (new Date(`${form.date}T00:00:00`) < new Date(new Date().toDateString())) return setError('Choose today or a future date.');
    if (form.endTime <= form.startTime) return setError('End time must be later than start time.');
    if (Number(form.capacity) < 1 || Number(form.price) < 0) return setError('Enter a valid capacity and ticket price.');
    try { await onSubmit({ ...form, price: Number(form.price), capacity: Number(form.capacity) }); }
    catch (err) { setError(err.message); }
  };

  return (
    <form className="event-form" onSubmit={submit}>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-grid">
        <label className="field field-wide">Event title<input name="title" value={form.title} onChange={change} required minLength="3" maxLength="100" placeholder="e.g. Campus Tech Fest" /></label>
        <label className="field">Category<select name="category" value={form.category} onChange={change}><option>Technology</option><option>Music</option><option>Education</option><option>Business</option><option>Sports</option><option>Art & Culture</option><option>Food</option><option>Other</option></select></label>
        <label className="field">City<input name="city" value={form.city} onChange={change} required placeholder="e.g. Pune" /></label>
        <label className="field field-wide">Description<textarea name="description" value={form.description} onChange={change} required maxLength="2000" rows="4" placeholder="Tell people what this event is about..." /></label>
        <label className="field">Venue<input name="venue" value={form.venue} onChange={change} required placeholder="Venue name" /></label>
        <label className="field">Event date<input type="date" name="date" value={form.date} onChange={change} required min={new Date().toISOString().slice(0, 10)} /></label>
        <label className="field">Start time<input type="time" name="startTime" value={form.startTime} onChange={change} required /></label>
        <label className="field">End time<input type="time" name="endTime" value={form.endTime} onChange={change} required /></label>
        <label className="field">Ticket price (₹)<input type="number" name="price" value={form.price} onChange={change} min="0" step="1" required /></label>
        <label className="field">Ticket capacity<input type="number" name="capacity" value={form.capacity} onChange={change} min="1" max="100000" step="1" required /></label>
        <label className="field field-wide">Image URL <span className="optional-text">(optional)</span><input type="url" name="imageUrl" value={form.imageUrl} onChange={change} placeholder="https://example.com/event-image.jpg" /></label>
      </div>
      <div className="form-actions"><button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button><button disabled={busy} className="btn btn-primary">{busy ? 'Saving...' : initialValues ? 'Save changes' : 'Create event'}</button></div>
    </form>
  );
}
