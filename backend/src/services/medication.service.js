
import prisma from '../config/prisma.js';

export async function listMedications(userId) {
  return prisma.medication.findMany({
    where: { userId },
    orderBy: { name: 'asc' }
  });
}

export async function createMedication(userId, data) {
  return prisma.medication.create({
    data: {
      name: data.name.trim(),
      dosage: data.dosage?.trim() || null,
      notes: data.notes?.trim() || null,
      quantity: data.quantity ?? 0,
      stockAlertAt: data.stockAlertAt ?? 5,
      userId
    }
  });
}

export async function updateMedication(userId, id, data) {
  const result = await prisma.medication.updateMany({
    where: { id, userId },
    data: {
      ...(data.name !== undefined && { name: data.name.trim() }),
      ...(data.dosage !== undefined && { dosage: data.dosage?.trim() || null }),
      ...(data.notes !== undefined && { notes: data.notes?.trim() || null }),
      ...(data.quantity !== undefined && { quantity: data.quantity }),
      ...(data.stockAlertAt !== undefined && { stockAlertAt: data.stockAlertAt })
    }
  });

  if (result.count === 0) {
    return null;
  }

  return prisma.medication.findFirst({
    where: { id, userId }
  });
}

export async function deleteMedication(userId, id) {
  const result = await prisma.medication.deleteMany({
    where: { id, userId }
  });

  return result.count > 0;
}
