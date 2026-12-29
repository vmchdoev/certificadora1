
import {
  listAlarms,
  createAlarm,
  updateAlarm,
  deleteAlarm
} from '../services/alarm.service.js';

export async function getAll(req, res) {
  try {
    const alarms = await listAlarms(req.user.id);
    return res.status(200).json(alarms);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Erro ao listar alarmes.'
    });
  }
}

export async function create(req, res) {
  try {
    const { medicationId, time, repeatDaily } = req.body;

    if (
      !Number.isInteger(medicationId) ||
      medicationId <= 0 ||
      typeof time !== 'string' ||
      !time.trim() ||
      typeof repeatDaily !== 'boolean'
    ) {
      return res.status(400).json({
        message: 'Informe medicamento, horário e repetição válidos.'
      });
    }

    const alarm = await createAlarm(req.user.id, {
      medicationId,
      time,
      repeatDaily
    });

    if (!alarm) {
      return res.status(404).json({
        message: 'Medicamento não encontrado.'
      });
    }

    return res.status(201).json(alarm);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Erro ao cadastrar alarme.'
    });
  }
}

export async function update(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'ID inválido.'
      });
    }

    const { medicationId, time, repeatDaily, active } = req.body;

    if (
      medicationId !== undefined &&
      (!Number.isInteger(medicationId) || medicationId <= 0)
    ) {
      return res.status(400).json({
        message: 'Medicamento inválido.'
      });
    }

    if (time !== undefined && (typeof time !== 'string' || !time.trim())) {
      return res.status(400).json({
        message: 'Horário inválido.'
      });
    }

    if (repeatDaily !== undefined && typeof repeatDaily !== 'boolean') {
      return res.status(400).json({
        message: 'Repetição inválida.'
      });
    }

    if (active !== undefined && typeof active !== 'boolean') {
      return res.status(400).json({
        message: 'Estado do alarme inválido.'
      });
    }

    const alarm = await updateAlarm(req.user.id, id, {
      medicationId,
      time,
      repeatDaily,
      active
    });

    if (!alarm) {
      return res.status(404).json({
        message: 'Alarme ou medicamento não encontrado.'
      });
    }

    return res.status(200).json(alarm);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Erro ao atualizar alarme.'
    });
  }
}

export async function remove(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: 'ID inválido.'
      });
    }

    const deleted = await deleteAlarm(req.user.id, id);

    if (!deleted) {
      return res.status(404).json({
        message: 'Alarme não encontrado.'
      });
    }

    return res.status(200).json({
      message: 'Alarme excluído com sucesso.'
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Erro ao excluir alarme.'
    });
  }
}
