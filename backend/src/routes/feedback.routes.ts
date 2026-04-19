import { Router, Response } from 'express';
import Feedback from '../models/Feedback';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/feedback - List feedback (optional ?eventId or ?clubId filter)
router.get('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const filter: any = {};
    if (req.query.eventId) filter.eventId = req.query.eventId;

    const feedbacks = await Feedback.find(filter).sort({ createdAt: -1 });
    const feedbacksWithId = feedbacks.map(f => ({
      ...f.toObject(),
      id: f._id.toString(),
    }));
    res.json(feedbacksWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/feedback - Submit feedback (Student)
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const feedback = await Feedback.create({
      ...req.body,
      studentId: req.user!.id,
    });
    res.status(201).json({ ...feedback.toObject(), id: feedback._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
