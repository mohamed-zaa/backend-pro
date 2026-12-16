
import express from 'express';

import { getCategories } from '../controllers/categoryController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Available transaction categories
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all available categories
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/', protect, getCategories);

export default router;
