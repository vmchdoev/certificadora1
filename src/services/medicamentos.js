
import api from './api';

function adaptarMedicamento(item) {
  return {
    id: item.id,
    nome: item.name,
    dosagem: item.dosage || '',
    observacoes: item.notes || '',
    quantidade: item.quantity,
    alertaEstoque: item.stockAlertAt,
    criadoEm: item.createdAt,
    atualizadoEm: item.updatedAt
  };
}

function prepararDados(dados) {
  return {
    name: dados.nome,
    dosage: dados.dosagem || null,
    notes: dados.observacoes || null,
    quantity: Number(dados.quantidade ?? 0),
    stockAlertAt: Number(dados.alertaEstoque ?? 5)
  };
}

export const medicamentosService = {
  async listar() {
    const response = await api.get('/medications');
    return response.data.map(adaptarMedicamento);
  },

  async buscar(id) {
    const items = await this.listar();
    return items.find((item) => String(item.id) === String(id)) ?? null;
  },

  async salvar(dados) {
    const payload = prepararDados(dados);

    const response = dados.id
      ? await api.put(`/medications/${dados.id}`, payload)
      : await api.post('/medications', payload);

    return adaptarMedicamento(response.data);
  },

  async excluir(id) {
    await api.delete(`/medications/${id}`);
  }
};
