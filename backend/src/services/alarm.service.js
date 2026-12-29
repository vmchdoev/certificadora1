
import prisma from '../config/prisma.js';

export async function listAlarms(userId) {
  return prisma.alarm.findMany({
    where: {
      medication: {
        userId
      }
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
    orderBy: {
      time: 'asc'
    }
  });
}

export async function createAlarm(userId, data) {
  // Confirma que o medicamento pertence ao usuário.
  const medication = await prisma.medication.findFirst({
    where: {
      id: data.medicationId,
      userId
    }
  });

  if (!medication) {
    return null;
  }

  return prisma.alarm.create({
    data: {
      time: data.time,
      repeatDaily: data.repeatDaily,
      active: true,
      medicationId: medication.id
    },
    include: {
      medication: true
    }
  });
}

export async function updateAlarm(userId, id, data) {
  const alarm = await prisma.alarm.findFirst({
    where: {
      id,
      medication: {
        userId
      }
    }
  });

  if (!alarm) {
    return null;
  }

  if (data.medicationId !== undefined) {
    const medication = await prisma.medication.findFirst({
      where: {
        id: data.medicationId,
        userId
      }
    });

    if (!medication) {
      return null;
    }
  }

  return prisma.alarm.update({
    where: { id },
    data: {
      ...(data.time !== undefined && { time: data.time }),
      ...(data.repeatDaily !== undefined && {
        repeatDaily: data.repeatDaily
      }),
      ...(data.active !== undefined && { active: data.active }),
      ...(data.medicationId !== undefined && {
        medicationId: data.medicationId
      })
    },
    include: {
      medication: true
    }
  });
}

export async function deleteAlarm(userId, id) {
  const result = await prisma.alarm.deleteMany({
    where: {
      id,
      medication: {
        userId
      }
    }
  });

  return result.count > 0;
}
