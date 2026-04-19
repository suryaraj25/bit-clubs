import { Router, Response } from 'express';
import Club from '../models/Club';
import User from '../models/User';
import Event from '../models/Event';
import MemberProgress from '../models/MemberProgress';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/clubs - List all clubs
router.get('/', async (req, res: Response): Promise<void> => {
  try {
    const clubs = await Club.find();
    const clubsWithId = clubs.map(c => ({
      ...c.toObject(),
      id: c._id.toString(),
    }));
    res.json(clubsWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/clubs/:id - Get single club
router.get('/:id', async (req, res: Response): Promise<void> => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) {
      res.status(404).json({ message: 'Club not found' });
      return;
    }
    res.json({ ...club.toObject(), id: club._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/clubs - Create club (Super Admin)
router.post('/', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const club = await Club.create(req.body);
    res.status(201).json({ ...club.toObject(), id: club._id.toString() });
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Club username already exists' });
      return;
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/clubs/:id - Update club profile
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const club = await Club.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!club) {
      res.status(404).json({ message: 'Club not found' });
      return;
    }
    res.json({ ...club.toObject(), id: club._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/clubs/:id - Delete club (Super Admin)
router.delete('/:id', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const club = await Club.findByIdAndDelete(req.params.id);
    if (!club) {
      res.status(404).json({ message: 'Club not found' });
      return;
    }
    res.json({ message: 'Club deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/clubs/:id/join - Student joins a club
router.post('/:id/join', authMiddleware, requireRole('student'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const clubId = req.params.id;
    const userId = req.user!.id;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (user.joinedClubIds.includes(clubId)) {
      res.status(400).json({ message: 'Already a member' });
      return;
    }

    user.joinedClubIds.push(clubId);
    await user.save();

    // Update club member count
    await Club.findByIdAndUpdate(clubId, { $inc: { memberCount: 1 } });

    // Initialize member progress
    await MemberProgress.findOneAndUpdate(
      { userId, clubId },
      { userId, clubId, points: 0, badges: [] },
      { upsert: true }
    );

    const updatedUser = user.toObject();
    const { password: _, ...userWithoutPassword } = updatedUser;
    res.json({ ...userWithoutPassword, id: user._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/clubs/:id/members - Get club members
router.get('/:id/members', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const clubId = req.params.id;
    const members = await User.find({
      role: 'student',
      joinedClubIds: clubId,
    }).select('-password');

    const membersWithId = members.map(m => ({
      ...m.toObject(),
      id: m._id.toString(),
    }));
    res.json(membersWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/clubs/:id/leaderboard - Get club leaderboard
router.get('/:id/leaderboard', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const clubId = req.params.id;
    const progress = await MemberProgress.find({ clubId }).sort({ points: -1 });

    const leaderboard = await Promise.all(
      progress.map(async (p, index) => {
        const user = await User.findById(p.userId).select('name');
        return {
          userId: p.userId,
          clubId: p.clubId,
          points: p.points,
          badges: p.badges,
          rank: index + 1,
          userName: user?.name || 'Unknown',
        };
      })
    );

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/clubs/:id/stats - Get club statistics
router.get('/:id/stats', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const clubId = req.params.id;
    const clubEvents = await Event.find({ clubId });
    const totalParticipants = clubEvents.reduce((acc, curr) => acc + curr.registeredCount, 0);
    const club = await Club.findById(clubId);

    res.json({
      eventCount: clubEvents.length,
      totalParticipants,
      upcoming: clubEvents.filter(e => e.status === 'Upcoming').length,
      members: club?.memberCount || 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
