import express from 'express';
const router = express.Router();
import {getUsers, getUserInfo, createUser, updateUser, } from '../controllers/users.js'

router.get('/', getUsers)
router.get('/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ID: ${id}`);
});
router.post('/create', createUser)
router.put('/update/:id',updateUser)



export default router;