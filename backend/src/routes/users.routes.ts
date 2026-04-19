import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/users - List all users
router.get('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await User.find().select('-password');
    const usersWithId = users.map(u => ({
      ...u.toObject(),
      id: u._id.toString(),
    }));
    res.json(usersWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/users - Create user (Super Admin)
router.post('/', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, username, role, department, batch, phone, clubId } = req.body;
    const hashedPassword = await bcrypt.hash(role === 'student' ? 'student123' : 'BIT2026', 10);

    const user = await User.create({
      name,
      username,
      password: hashedPassword,
      role,
      department,
      batch,
      phone,
      clubId,
      joinedClubIds: [],
      points: 0,
      badges: [],
    });

    const userObj = user.toObject();
    const { password: _, ...userWithoutPassword } = userObj;
    res.status(201).json({ ...userWithoutPassword, id: user._id.toString() });
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Username already exists' });
      return;
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/users/:id - Update user
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { password, ...updateData } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password');
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.json({ ...user.toObject(), id: user._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/users/:id - Delete user (Super Admin)
router.delete('/:id', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
