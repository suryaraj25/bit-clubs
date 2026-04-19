import { Router, Response } from 'express';
import User from '../models/User';
import Club from '../models/Club';
import Event from '../models/Event';
import Report from '../models/Report';
import Registration from '../models/Registration';
import MemberProgress from '../models/MemberProgress';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/stats/dashboard - Super Admin dashboard stats
router.get('/dashboard', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [totalClubs, totalEvents, totalStudents, pendingReports] = await Promise.all([
      Club.countDocuments(),
      Event.countDocuments(),
      User.countDocuments({ role: 'student' }),
      Report.countDocuments({ status: 'Submitted' }),
    ]);

    res.json({
      activeClubs: totalClubs,
      totalEvents,
      totalStudents,
      pendingReports,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/stats/recruitment - Get recruitment status
router.get('/recruitment', async (req, res: Response): Promise<void> => {
  try {
    // Store recruitment status in a simple way - using environment or a settings collection
    // For simplicity, we'll always return true here; the frontend manages this in-memory
    res.json({ recruitmentOpen: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/stats/member-progress - Get member progress for a user in a club
router.get('/member-progress', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId, clubId } = req.query;
    const filter: any = {};
    if (userId) filter.userId = userId;
    if (clubId) filter.clubId = clubId;

    const progress = await MemberProgress.find(filter);
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
