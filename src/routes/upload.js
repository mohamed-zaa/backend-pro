
import express from 'express';

import { upload } from '../middleware/upload.js';
import { uploadFile } from '../controllers/uploadController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Upload
 *   description: Profile picture upload
 */

/**
 * @swagger
 * /upload/profile-picture:
 *   post:
 *     summary: Upload profile picture to Cloudinary
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Profile picture uploaded successfully
 *       400:
 *         description: No file uploaded or invalid file type
 *       401:
 *         description: Unauthorized
 */
router.post(
  '/profile-picture',
  protect,
  upload.single('file'),
  uploadFile
);

export default router;
