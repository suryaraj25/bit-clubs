import { Router, Response } from 'express';
import Reward from '../models/Reward';
import UserReward from '../models/UserReward';
import User from '../models/User';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/rewards - List rewards
router.get('/', async (req, res: Response): Promise<void> => {
  try {
    const rewards = await Reward.find();
    const rewardsWithId = rewards.map(r => ({
      ...r.toObject(),
      id: r._id.toString(),
    }));
    res.json(rewardsWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/rewards/:id/redeem - Redeem reward (Student)
router.post('/:id/redeem', authMiddleware, requireRole('student'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const reward = await Reward.findById(req.params.id);
    if (!reward) {
      res.json({ success: false, message: 'Reward not found' });
      return;
    }

    const user = await User.findById(req.user!.id);
    if (!user) {
      res.json({ success: false, message: 'User not found' });
      return;
    }

    if (user.points < reward.pointsCost) {
      res.json({ success: false, message: 'Insufficient points' });
      return;
    }

    // Deduct points
    user.points -= reward.pointsCost;
    await user.save();

    // Record redemption
    await UserReward.create({
      userId: req.user!.id,
      rewardId: req.params.id,
      redeemedAt: new Date().toISOString(),
    });

    const userObj = user.toObject();
    const { password: _, ...userWithoutPassword } = userObj;

    res.json({
      success: true,
      message: `Successfully redeemed ${reward.name}!`,
      user: { ...userWithoutPassword, id: user._id.toString() },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
