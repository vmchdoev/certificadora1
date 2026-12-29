import { Router } from 'express';
import prisma from '../config/prisma.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      status: 'OK',
      api: 'online',
      database: 'connected',
      message: 'Vida+ está funcionando!'
    });
  } catch (error) {
    console.error('Erro ao conectar ao PostgreSQL:', error);

    return res.status(503).json({
      status: 'ERROR',
      api: 'online',
      database: 'disconnected'
    });
  }
});

export default router;