
import {
  listMedications,
  createMedication,
  updateMedication,
  deleteMedication
} from '../services/medication.service.js';

export async function getAll(req, res) {
  try {
    const medications = await listMedications(req.user.id);
    return res.status(200).json(medications);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro ao listar medicamentos.' });
  }
}

export async function create(req, res) {
  try {
    const { name, dosage, notes, quantity, stockAlertAt } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ message: 'O nome é obrigatório.' });
    }

    if (
      (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 0)) ||
      (stockAlertAt !== undefined && (!Number.isInteger(stockAlertAt) || stockAlertAt < 0))
    ) {
      return res.status(400).json({
        message: 'Quantidade e alerta de estoque devem ser números inteiros não negativos.'
      });
    }

    const medication = await createMedication(req.user.id, {
      name,
      dosage,
      notes,
      quantity,
      stockAlertAt
    });

    return res.status(201).json(medication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro ao cadastrar medicamento.' });
  }
}

export async function update(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const { name, dosage, notes, quantity, stockAlertAt } = req.body;

    if (name !== undefined && (typeof name !== 'string' || !name.trim())) {
      return res.status(400).json({ message: 'O nome não pode ser vazio.' });
    }

    if (
      (quantity !== undefined && (!Number.isInteger(quantity) || quantity < 0)) ||
      (stockAlertAt !== undefined && (!Number.isInteger(stockAlertAt) || stockAlertAt < 0))
    ) {
      return res.status(400).json({
        message: 'Quantidade e alerta de estoque devem ser números inteiros não negativos.'
      });
    }

    const medication = await updateMedication(req.user.id, id, {
      name,
      dosage,
      notes,
      quantity,
      stockAlertAt
    });

    if (!medication) {
      return res.status(404).json({ message: 'Medicamento não encontrado.' });
    }

    return res.status(200).json(medication);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro ao atualizar medicamento.' });
  }
}

export async function remove(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const deleted = await deleteMedication(req.user.id, id);

    if (!deleted) {
      return res.status(404).json({ message: 'Medicamento não encontrado.' });
    }

    return res.status(200).json({ message: 'Medicamento excluído com sucesso.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro ao excluir medicamento.' });
  }
}
