import { Router } from 'express';
import { optionalAuthMiddleware } from '../middleware/auth';
import { prisma } from '../config/prisma';

const router = Router();

// POST /api/courses (admin only - para popular dados)
router.post('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const { title, description, provider, price, duration, level, category, image, kiwifyLink } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const course = await prisma.course.create({
      data: {
        title,
        description,
        provider: provider || 'Tranship',
        price: price || 0,
        duration: duration || 0,
        level: level || 'intermediary',
        category: category || 'Geral',
        image,
        kiwifyLink,
      },
    });

    res.json(course);
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ error: 'Failed to create course' });
  }
});

// GET /api/courses
router.get('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const { category, level, limit = '20' } = req.query;

    const where: any = { isActive: true };

    if (category) where.category = String(category);
    if (level) where.level = String(level);

    const courses = await prisma.course.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: Math.min(parseInt(String(limit)), 100),
    });

    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// GET /api/courses/:id
router.get('/:id', optionalAuthMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const course = await prisma.course.findUnique({ where: { id } });

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

export default router;
