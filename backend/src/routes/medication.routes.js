
import { Router } from 'express';

import { authenticateToken } from '../middlewares/auth.middleware.js';

import {
  getAll,
  create,
  update,
  remove
} from '../controllers/medication.controller.js';

const router = Router();

router.use(authenticateToken);

router.get('/', getAll);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

export default router;
