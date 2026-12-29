
import prisma from '../config/prisma.js';

export async function listPrescriptions(userId) {
  return prisma.prescription.findMany({
    where: {
      medication: { userId }
    },
    include: {
      medication: {
        select: {
          id: true,
          name: true,
          dosage: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });
}

export async function findPrescription(userId, id) {
  return prisma.prescription.findFirst({
    where: {
      id,
      medication: { userId }
    }
  });
}

export async function createPrescription(userId, data) {
  const medication = await prisma.medication.findFirst({
    where: {
      id: data.medicationId,
      userId
    }
  });

  if (!medication) {
    return null;
  }

  return prisma.prescription.create({
    data: {
      title: data.title.trim(),
      prescriptionDate: data.prescriptionDate || null,
      notes: data.notes?.trim() || null,
      originalName: data.originalName,
      storagePath: data.storagePath,
      mimeType: data.mimeType,
      size: data.size,
      medicationId: medication.id
    },
    include: {
      medication: {
        select: {
          id: true,
          name: true,
          dosage: true
        }
      }
    }
  });
}

export async function deletePrescription(userId, id) {
  const prescription = await findPrescription(userId, id);

  if (!prescription) {
    return null;
  }

  await prisma.prescription.delete({
    where: { id }
  });

  return prescription;
}
