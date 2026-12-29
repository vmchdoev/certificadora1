
import api from './api';

function adaptarReceita(item) {
  return {
    id: item.id,
    titulo: item.title,
    data: item.prescriptionDate
      ? String(item.prescriptionDate).slice(0, 10)
      : '',
    observacoes: item.notes || '',
    medicamentoId: item.medicationId,
    medicamento: item.medication
      ? {
          id: item.medication.id,
          nome: item.medication.name,
          dosagem: item.medication.dosage
        }
      : null,
    nomeArquivo: item.originalName,
    tipoArquivo: item.mimeType,
    tamanho: item.size,
    criadoEm: item.createdAt
  };
}

export const receitasService = {
  async listar() {
    const response = await api.get('/prescriptions');
    return response.data.map(adaptarReceita);
  },

  async adicionar(dados) {
    const formData = new FormData();

    formData.append('title', dados.titulo);
    formData.append('prescriptionDate', dados.data || '');
    formData.append('notes', dados.observacoes || '');
    formData.append('medicationId', String(dados.medicamentoId));
    formData.append('file', dados.arquivo);

    const response = await api.post('/prescriptions', formData);

    return adaptarReceita(response.data);
  },

  async excluir(id) {
    await api.delete(`/prescriptions/${id}`);
  },

  async obterArquivo(id) {
    const response = await api.get(`/prescriptions/${id}/file`, {
      responseType: 'blob'
    });

    return response.data;
  }
};
