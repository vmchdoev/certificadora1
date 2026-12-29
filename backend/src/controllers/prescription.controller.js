
import fs from 'node:fs/promises';
import path from 'node:path';

import {
  listPrescriptions,
  findPrescription,
  createPrescription,
  deletePrescription
} from '../services/prescription.service.js';

export async function getAll(req, res) {
  try {
    const prescriptions = await listPrescriptions(req.user.id);
    return res.status(200).json(prescriptions);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Erro ao listar receitas.'
    });
  }
}

export async function create(req, res) {
  let uploadedPath = req.file?.path;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'Selecione um arquivo.'
      });
    }

    const { title, prescriptionDate, notes, medicationId } = req.body;
    const parsedMedicationId = Number(medicationId);

    if (!title?.trim() || title.trim().length > 120) {
      return res.status(400).json({
        message: 'Informe um título de até 120 caracteres.'
      });
    }

    if (!Number.isInteger(parsedMedicationId) || parsedMedicationId <= 0) {
      return res.status(400).json({
        message: 'Medicamento inválido.'
      });
    }

    if (notes && notes.length > 1000) {
      return res.status(400).json({
        message: 'As observações devem ter até 1000 caracteres.'
      });
    }

    let parsedDate = null;

    if (prescriptionDate) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(prescriptionDate)) {
        return res.status(400).json({
          message: 'Data da receita inválida.'
        });
      }

      parsedDate = new Date(`${prescriptionDate}T00:00:00.000Z`);

      if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== prescriptionDate
      ) {
        return res.status(400).json({
          message: 'Data da receita inválida.'
        });
      }
    }

    const prescription = await createPrescription(req.user.id, {
      title: title.trim(),
      prescriptionDate: parsedDate,
      notes,
      medicationId: parsedMedicationId,
      originalName: path.basename(req.file.originalname),
      storagePath: req.file.path,
      mimeType: req.file.mimetype,
      size: req.file.size
    });

    if (!prescription) {
      await fs.unlink(uploadedPath).catch(() => {});
      uploadedPath = null;

      return res.status(404).json({
        message: 'Medicamento não encontrado.'
      });
    }

    uploadedPath = null;

    return res.status(201).json(prescription);
  } catch (error) {
    if (uploadedPath) {
      await fs.unlink(uploadedPath).catch(() => {});
    }

    console.error(error);
    return res.status(500).json({
      message: 'Erro ao cadastrar receita.'
    });
  }
}

export async function getFile(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const prescription = await findPrescription(req.user.id, id);

    if (!prescription) {
      return res.status(404).json({
        message: 'Receita não encontrada.'
      });
    }

    await fs.access(prescription.storagePath);

    res.setHeader('Content-Type', prescription.mimeType);
    res.setHeader(
      'Content-Disposition',
      `inline; filename="receita-${prescription.id}"`
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');

    return res.sendFile(path.resolve(prescription.storagePath));
  } catch (error) {
    if (error.code === 'ENOENT') {
      return res.status(404).json({
        message: 'Arquivo não encontrado no servidor.'
      });
    }

    console.error(error);
    return res.status(500).json({
      message: 'Erro ao abrir receita.'
    });
  }
}

export async function remove(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const prescription = await deletePrescription(req.user.id, id);

    if (!prescription) {
      return res.status(404).json({
        message: 'Receita não encontrada.'
      });
    }

    await fs.unlink(prescription.storagePath).catch((error) => {
      console.error('Não foi possível remover o arquivo:', error);
    });

    return res.status(200).json({
      message: 'Receita excluída com sucesso.'
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Erro ao excluir receita.'
    });
  }
}
