import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quantity: { type: Number, required: true, min: 1, max: 10, default: 1 },
  totalAmount: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
  bookingCode: { type: String, required: true, unique: true }
}, { timestamps: true });

bookingSchema.index({ event: 1, user: 1 }, { unique: true, partialFilterExpression: { status: 'confirmed' } });
export default mongoose.model('Booking', bookingSchema);
