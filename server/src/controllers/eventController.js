import Event from '../models/Event.js';
import Booking from '../models/Booking.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function validateEvent(body) {
  const required = ['title', 'description', 'category', 'venue', 'city', 'date', 'startTime', 'endTime'];
  for (const field of required) {
    if (typeof body[field] !== 'string' || !body[field].trim()) throw new Error(`${field} is required.`);
  }
  const date = new Date(body.date);
  if (Number.isNaN(date.getTime())) throw new Error('Enter a valid event date.');
  const price = Number(body.price);
  const capacity = Number(body.capacity);
  if (!Number.isFinite(price) || price < 0) throw new Error('Price must be zero or greater.');
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 100000) throw new Error('Capacity must be a whole number between 1 and 100000.');
  if (body.title.trim().length > 100) throw new Error('Title must be 100 characters or fewer.');
  if (body.description.trim().length > 2000) throw new Error('Description must be 2000 characters or fewer.');
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(body.startTime) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(body.endTime)) {
    throw new Error('Enter valid start and end times.');
  }
  if (body.endTime <= body.startTime) throw new Error('End time must be later than start time.');
  if (body.imageUrl && !/^https?:\/\//i.test(body.imageUrl.trim())) throw new Error('Image URL must start with http:// or https://.');
  return {
    title: body.title.trim(), description: body.description.trim(), category: body.category.trim(),
    venue: body.venue.trim(), city: body.city.trim(), date, startTime: body.startTime.trim(),
    endTime: body.endTime.trim(), price, capacity, imageUrl: body.imageUrl?.trim() || ''
  };
}

export const listEvents = asyncHandler(async (req, res) => {
  const { search, category, upcoming, limit } = req.query;
  const filter = {};
  if (category && category !== 'All') filter.category = category;
  if (upcoming !== 'false') filter.date = { $gte: new Date(new Date().setHours(0, 0, 0, 0)) };
  if (search?.trim()) {
    const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: safeSearch, $options: 'i' } },
      { category: { $regex: safeSearch, $options: 'i' } },
      { city: { $regex: safeSearch, $options: 'i' } }
    ];
  }
  let query = Event.find(filter).sort({ date: 1 });
  if (limit && Number.isInteger(Number(limit))) query = query.limit(Math.min(Number(limit), 100));
  const events = await query;
  res.json({ events });
});

export const getEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found.' });
  res.json({ event });
});

export const createEvent = asyncHandler(async (req, res) => {
  let values;
  try { values = validateEvent(req.body); }
  catch (error) { return res.status(400).json({ message: error.message }); }
  if (values.date < new Date(new Date().setHours(0, 0, 0, 0))) {
    return res.status(400).json({ message: 'Event date cannot be in the past.' });
  }
  const event = await Event.create({ ...values, createdBy: req.user._id });
  res.status(201).json({ message: 'Event created successfully.', event });
});

export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found.' });
  let values;
  try { values = validateEvent(req.body); }
  catch (error) { return res.status(400).json({ message: error.message }); }
  if (values.capacity < event.bookedCount) {
    return res.status(400).json({ message: `Capacity cannot be lower than ${event.bookedCount} confirmed tickets.` });
  }
  if (values.date < new Date(new Date().setHours(0, 0, 0, 0))) {
    return res.status(400).json({ message: 'Event date cannot be in the past.' });
  }
  Object.assign(event, values);
  await event.save();
  res.json({ message: 'Event updated successfully.', event });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found.' });
  await Booking.deleteMany({ event: event._id });
  await event.deleteOne();
  res.json({ message: 'Event and its booking records were deleted.' });
});

export const adminEvents = asyncHandler(async (_req, res) => {
  const events = await Event.find().sort({ createdAt: -1 });
  res.json({ events });
});
