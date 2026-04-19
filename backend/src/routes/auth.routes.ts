import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Club from '../models/Club';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'bit-club-portal-super-secret-key-2026';

// POST /api/auth/login
router.post('/login', async (req, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ message: 'Username and password are required' });
      return;
    }

    // Try direct user lookup first (super admin, students)
    let user = await User.findOne({ username: { $regex: new RegExp(`^${username}$`, 'i') } });

    // If not found, check if username matches a club name (club admin login)
    if (!user) {
      const club = await Club.findOne({ username: { $regex: new RegExp(`^${username}$`, 'i') } });
      if (club) {
        // Find the club admin user
        user = await User.findOne({ clubId: club._id.toString() });
        if (!user) {
          // Auto-create a club admin user if it doesn't exist
          const hashedPassword = await bcrypt.hash('BIT2026', 10);
          user = await User.create({
            username: club.username,
            name: club.name + ' Admin',
            password: hashedPassword,
            role: 'club_admin',
            clubId: club._id.toString(),
          });
        }
      }
    }

    // Student auto-registration: if roll number pattern and not found
    if (!user && username.startsWith('7376')) {
      const hashedPassword = await bcrypt.hash('student123', 10);
      user = await User.create({
        username,
        name: 'Student ' + username.slice(-3),
        password: hashedPassword,
        role: 'student',
        department: 'IT',
        batch: '2023-2027',
        joinedClubIds: [],
        points: 0,
        badges: [],
      });
    }

    if (!user) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      {
        id: user._id.toString(),
        username: user.username,
        role: user.role,
        clubId: user.clubId,
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Return user without password
    const userObj = user.toObject();
    const { password: _, ...userWithoutPassword } = userObj;

    res.json({
      token,
      user: {
        ...userWithoutPassword,
        id: user._id.toString(),
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
