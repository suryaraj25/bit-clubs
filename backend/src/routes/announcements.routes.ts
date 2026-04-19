import { Router, Response } from 'express';
import Announcement from '../models/Announcement';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/announcements - List announcements
router.get('/', async (req, res: Response): Promise<void> => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    const announcementsWithId = announcements.map(a => ({
      ...a.toObject(),
      id: a._id.toString(),
    }));
    res.json(announcementsWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/announcements - Create announcement (Super Admin)
router.post('/', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const announcement = await Announcement.create(req.body);
    res.status(201).json({ ...announcement.toObject(), id: announcement._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/announcements/:id - Delete announcement
router.delete('/:id', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);
    if (!announcement) {
      res.status(404).json({ message: 'Announcement not found' });
      return;
    }
    res.json({ message: 'Announcement deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
