import express  from 'express'
const router = express.Router();

import {
  createBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook
}  from '../controllers/booksController.js';

router.post('/', createBook);
router.get('/', getBooks);
router.get('/:id', getBook);
router.put('/:id', updateBook);
router.delete('/:id', deleteBook);

export default router;