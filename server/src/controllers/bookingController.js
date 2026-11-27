import crypto from 'crypto';
import Booking from '../models/Booking.js';
import Event from '../models/Event.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createBooking = asyncHandler(async (req, res) => {
  const quantity = Number(req.body.quantity ?? 1);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    return res.status(400).json({ message: 'You can book between 1 and 10 tickets at a time.' });
  }
  const event = await Event.findById(req.params.eventId);
  if (!event) return res.status(404).json({ message: 'Event not found.' });
  if (event.date < new Date(new Date().setHours(0, 0, 0, 0))) {
    return res.status(400).json({ message: 'This event has already taken place.' });
  }
  const alreadyBooked = await Booking.findOne({ event: event._id, user: req.user._id, status: 'confirmed' });
  if (alreadyBooked) return res.status(409).json({ message: 'You already have a confirmed booking for this event.' });

  // Atomic capacity update prevents two users from taking the final seats simultaneously.
  const reservedEvent = await Event.findOneAndUpdate(
    { _id: event._id, $expr: { $lte: [{ $add: ['$bookedCount', quantity] }, '$capacity'] } },
    { $inc: { bookedCount: quantity } },
    { new: true }
  );
  if (!reservedEvent) return res.status(409).json({ message: 'Not enough tickets are available.' });

  try {
    const booking = await Booking.create({
      event: event._id,
      user: req.user._id,
      quantity,
      totalAmount: event.price * quantity,
      bookingCode: `EVT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`
    });
    await booking.populate('event', 'title date venue city category price');
    res.status(201).json({ message: 'Your tickets have been booked successfully.', booking });
  } catch (error) {
    await Event.updateOne({ _id: event._id }, { $inc: { bookedCount: -quantity } });
    if (error.code === 11000) return res.status(409).json({ message: 'You already have a booking for this event.' });
    throw error;
  }
});

export const myBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('event', 'title date venue city category price imageUrl').sort({ createdAt: -1 });
  res.json({ bookings });
});

export const cancelBooking = asyncHandler(async (req, res) => {
  // Change status atomically so repeated requests cannot release the same tickets twice.
  const booking = await Booking.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id, status: 'confirmed' },
    { $set: { status: 'cancelled' } },
    { new: true }
  );
  if (!booking) {
    const existing = await Booking.findOne({ _id: req.params.id, user: req.user._id });
    if (!existing) return res.status(404).json({ message: 'Booking not found.' });
    return res.status(400).json({ message: 'This booking is already cancelled.' });
  }
  await Event.updateOne({ _id: booking.event }, { $inc: { bookedCount: -booking.quantity } });
  res.json({ message: 'Booking cancelled successfully.' });
});

export const allBookings = asyncHandler(async (_req, res) => {
  const bookings = await Booking.find().populate('event', 'title date venue city').populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ bookings });
});
