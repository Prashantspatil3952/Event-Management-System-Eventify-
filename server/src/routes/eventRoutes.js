import { Router } from 'express';
import { adminEvents, createEvent, deleteEvent, getEvent, listEvents, updateEvent } from '../controllers/eventController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();
router.get('/', listEvents);
router.get('/admin/all', protect, adminOnly, adminEvents);
router.post('/', protect, adminOnly, createEvent);
router.get('/:id', getEvent);
router.put('/:id', protect, adminOnly, updateEvent);
router.delete('/:id', protect, adminOnly, deleteEvent);
export default router;
