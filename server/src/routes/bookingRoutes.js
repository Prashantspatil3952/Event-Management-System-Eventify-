import { Router } from 'express';
import { allBookings, cancelBooking, createBooking, myBookings } from '../controllers/bookingController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();
router.post('/:eventId', protect, createBooking);
router.get('/my', protect, myBookings);
router.patch('/:id/cancel', protect, cancelBooking);
router.get('/admin/all', protect, adminOnly, allBookings);
export default router;
