import { Router, Response } from 'express';
import Event from '../models/Event';
import Registration from '../models/Registration';
import User from '../models/User';
import MemberProgress from '../models/MemberProgress';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/events - List events (optional ?clubId filter)
router.get('/', async (req, res: Response): Promise<void> => {
  try {
    const filter: any = {};
    if (req.query.clubId) filter.clubId = req.query.clubId;

    const events = await Event.find(filter).sort({ date: -1 });
    const eventsWithId = events.map(e => ({
      ...e.toObject(),
      id: e._id.toString(),
    }));
    res.json(eventsWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/events/:id - Get single event
router.get('/:id', async (req, res: Response): Promise<void> => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }
    res.json({ ...event.toObject(), id: event._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/events - Create event (Club Admin)
router.post('/', authMiddleware, requireRole('club_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const event = await Event.create({
      ...req.body,
      clubId: req.body.clubId || req.user!.clubId,
    });
    res.status(201).json({ ...event.toObject(), id: event._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/events/:id - Delete event
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }
    // Clean up registrations
    await Registration.deleteMany({ eventId: req.params.id });
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/events/:id/otp - Generate OTP (Club Admin)
router.post('/:id/otp', authMiddleware, requireRole('club_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 20000; // 20 seconds

    const event = await Event.findByIdAndUpdate(
      req.params.id,
      { otp: newOtp, otpExpiry },
      { new: true }
    );

    if (!event) {
      res.status(404).json({ message: 'Event not found' });
      return;
    }

    res.json({ otp: newOtp, otpExpiry, id: event._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/events/:id/register - Student registers for event
router.post('/:id/register', authMiddleware, requireRole('student'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const eventId = req.params.id;
    const studentId = req.user!.id;

    // Check if already registered
    const existing = await Registration.findOne({ eventId, studentId });
    if (existing) {
      res.status(400).json({ message: 'Already registered' });
      return;
    }

    const registration = await Registration.create({
      eventId,
      studentId,
      status: 'Registered',
      otpEntered: false,
      registeredAt: new Date().toISOString().split('T')[0],
    });

    // Update event count
    await Event.findByIdAndUpdate(eventId, { $inc: { registeredCount: 1 } });

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/events/:id/attendance - Mark attendance with OTP
router.post('/:id/attendance', authMiddleware, requireRole('student'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const eventId = req.params.id;
    const studentId = req.user!.id;
    const { otp } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      res.status(404).json({ success: false, message: 'Event not found' });
      return;
    }

    if (!event.otp || !event.otpExpiry) {
      res.json({ success: false, message: 'Attendance has not started for this event yet.' });
      return;
    }

    if (Date.now() > event.otpExpiry) {
      res.json({ success: false, message: 'OTP has expired. Please ask the admin to regenerate.' });
      return;
    }

    if (event.otp !== otp) {
      res.json({ success: false, message: 'Invalid OTP' });
      return;
    }

    // Mark attendance
    await Registration.findOneAndUpdate(
      { eventId, studentId },
      { status: 'Attended', otpEntered: true }
    );

    // Award points
    const user = await User.findByIdAndUpdate(
      studentId,
      { $inc: { points: 10 } },
      { new: true }
    );

    // Update club-specific progress
    await MemberProgress.findOneAndUpdate(
      { userId: studentId, clubId: event.clubId },
      { $inc: { points: 10 } }
    );

    const userObj = user?.toObject();
    if (userObj) {
      const { password: _, ...userWithoutPassword } = userObj;
      res.json({
        success: true,
        message: 'Attendance marked successfully! You earned 10 points.',
        user: { ...userWithoutPassword, id: user!._id.toString() },
      });
    } else {
      res.json({ success: true, message: 'Attendance marked successfully!' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/events/:id/registrations - Get event participants
router.get('/:id/registrations', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const eventId = req.params.id;
    const regs = await Registration.find({ eventId });
    const studentIds = regs.map(r => r.studentId);
    const students = await User.find({ _id: { $in: studentIds } }).select('-password');

    const studentsWithId = students.map(s => ({
      ...s.toObject(),
      id: s._id.toString(),
    }));
    res.json(studentsWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/events/registrations/student - Get all registrations for current student
router.get('/registrations/mine', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const regs = await Registration.find({ studentId: req.user!.id });
    res.json(regs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
