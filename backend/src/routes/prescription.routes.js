
import { Router } from 'express';

import { authenticateToken } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/upload.middleware.js';

import {
  getAll,
  create,
  getFile,
  remove
} from '../controllers/prescription.controller.js';

const router = Router();

router.use(authenticateToken);

router.get('/', getAll);
router.get('/:id/file', getFile);
router.post('/', upload.single('file'), create);
router.delete('/:id', remove);

export default router;
