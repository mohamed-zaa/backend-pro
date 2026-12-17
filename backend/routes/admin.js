
import express from 'express';

import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/authorize.js';

import { getAdminOverview } from '../controllers/admin.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin-only dashboard and overview
 */

/**
 * @swagger
 * /admin/dashboard:
 *   get:
 *     summary: Get admin dashboard
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin dashboard retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */
router.get('/dashboard', protect, authorize('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: `Welcome to the admin dashboard, ${req.user.name}`,
    user: {
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

/**
 * @swagger
 * /admin/overview:
 *   get:
 *     summary: Get total users and top spending categories
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin overview retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */
router.get('/overview', protect, authorize('admin'), getAdminOverview);

export default router;
