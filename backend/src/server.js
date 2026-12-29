import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.routes.js';
import prisma from './config/prisma.js';
import authRoutes from './routes/auth.routes.js';
import medicationRoutes from './routes/medication.routes.js';
import alarmRoutes from './routes/alarm.routes.js';
import prescriptionRoutes from './routes/prescription.routes.js';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.use('/api/health', healthRoutes);

app.use('/api/auth', authRoutes);

app.use('/api/medications', medicationRoutes);

app.use('/api/alarms', alarmRoutes);

app.use('/api/prescriptions', prescriptionRoutes);

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Vida+ API executando na porta ${PORT}`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);