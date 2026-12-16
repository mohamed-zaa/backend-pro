
import express from 'express';
import { login, register } from '../controllers/auth.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validateZod.js';
import { createUserSchema } from '../schemas/userSchema.js';

const router = express.Router();

// Register
router.post('/register', validate(createUserSchema), register);

// Login
router.post('/login', login);

// Protected profile
router.get('/profile', protect, (req, res) => {
    res.json(req.user);
});

export default router;
