import { Router } from 'express';
import { authMiddleware, optionalAuthMiddleware, AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';

const router = Router();

// GET /api/jobs - List jobs with filters
router.get('/', optionalAuthMiddleware, async (req: AuthRequest, res) => {
  try {
    const { city, state, title, experienceLevel, limit = '10', offset = '0' } = req.query;

    const where: any = { isActive: true };

    if (city) where.city = { contains: String(city), mode: 'insensitive' };
    if (state) where.state = String(state);
    if (title) where.title = { contains: String(title), mode: 'insensitive' };
    if (experienceLevel) where.experienceLevel = String(experienceLevel);

    const jobs = await prisma.job.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: Math.min(parseInt(String(limit)), 50),
      skip: parseInt(String(offset)),
    });

    const total = await prisma.job.count({ where });

    res.json({
      jobs,
      total,
      limit: parseInt(String(limit)),
      offset: parseInt(String(offset)),
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// GET /api/jobs/:id - Job details
router.get('/:id', optionalAuthMiddleware, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({ where: { id } });

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const applied = req.userId
      ? await prisma.jobApplication.findUnique({
          where: { userId_jobId: { userId: req.userId, jobId: id } },
        })
      : null;

    res.json({
      ...job,
      applied: !!applied,
    });
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
});

// POST /api/jobs/:id/apply
router.post('/:id/apply', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({ where: { id } });
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const existingApplication = await prisma.jobApplication.findUnique({
      where: { userId_jobId: { userId: req.userId!, jobId: id } },
    });

    if (existingApplication) {
      return res.status(400).json({ error: 'Already applied to this job' });
    }

    const application = await prisma.jobApplication.create({
      data: {
        userId: req.userId!,
        jobId: id,
      },
    });

    res.json(application);
  } catch (error) {
    console.error('Error applying to job:', error);
    res.status(500).json({ error: 'Failed to apply to job' });
  }
});

export default router;
