import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';

const router = Router();

// GET /api/certificates
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const certificates = await prisma.certificate.findMany({
      where: { userId: req.userId },
      orderBy: { expirationDate: 'asc' },
    });

    res.json(certificates);
  } catch (error) {
    console.error('Error fetching certificates:', error);
    res.status(500).json({ error: 'Failed to fetch certificates' });
  }
});

// POST /api/certificates
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const {
      certificateName,
      issuer,
      issueDate,
      expirationDate,
      certificateImage,
      certificatePDF,
      certificateType,
    } = req.body;

    if (!certificateName) {
      return res.status(400).json({ error: 'Certificate name is required' });
    }

    // Determine status based on expiration date
    let status = 'valid';
    if (expirationDate) {
      const expDate = new Date(expirationDate);
      const today = new Date();
      const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

      if (expDate < today) {
        status = 'expired';
      } else if (expDate < thirtyDaysFromNow) {
        status = 'expiring';
      }
    }

    const certificate = await prisma.certificate.create({
      data: {
        userId: req.userId!,
        certificateName,
        issuer,
        issueDate: issueDate ? new Date(issueDate) : null,
        expirationDate: expirationDate ? new Date(expirationDate) : null,
        certificateImage,
        certificatePDF,
        certificateType: certificateType || 'NR',
        status,
      },
    });

    res.json(certificate);
  } catch (error) {
    console.error('Error creating certificate:', error);
    res.status(500).json({ error: 'Failed to create certificate' });
  }
});

// DELETE /api/certificates/:id
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const certificate = await prisma.certificate.findUnique({ where: { id } });

    if (!certificate || certificate.userId !== req.userId) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    await prisma.certificate.delete({ where: { id } });

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting certificate:', error);
    res.status(500).json({ error: 'Failed to delete certificate' });
  }
});

export default router;
