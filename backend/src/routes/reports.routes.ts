import { Router, Response } from 'express';
import Report from '../models/Report';
import { authMiddleware, requireRole, AuthRequest } from '../middleware/auth';

const router = Router();

// GET /api/reports - List reports
router.get('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const filter: any = {};
    if (req.user!.role === 'club_admin' && req.user!.clubId) {
      filter.clubId = req.user!.clubId;
    }
    if (req.query.clubId) {
      filter.clubId = req.query.clubId;
    }

    const reports = await Report.find(filter).sort({ createdAt: -1 });
    const reportsWithId = reports.map(r => ({
      ...r.toObject(),
      id: r._id.toString(),
    }));
    res.json(reportsWithId);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/reports - Submit report
router.post('/', authMiddleware, requireRole('club_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const report = await Report.create(req.body);
    res.status(201).json({ ...report.toObject(), id: report._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/reports/:id/status - Approve/Reject report (Super Admin)
router.put('/:id/status', authMiddleware, requireRole('super_admin'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, feedback } = req.body;
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, feedback },
      { new: true }
    );

    if (!report) {
      res.status(404).json({ message: 'Report not found' });
      return;
    }

    res.json({ ...report.toObject(), id: report._id.toString() });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
