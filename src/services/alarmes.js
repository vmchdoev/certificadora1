
import api from './api';

function adaptarAlarme(item) {
  return {
    id: item.id,
    medicamentoId: item.medicationId,
    horario: item.time,
    repetir: item.repeatDaily ? 'daily' : '',
    ativo: item.active,
    criadoEm: item.createdAt,
    medicamento: item.medication
      ? {
          id: item.medication.id,
          nome: item.medication.name,
          dosagem: item.medication.dosage
        }
      : null
  };
}

function prepararDados(dados) {
  return {
    medicationId: Number(dados.medicamentoId),
    time: dados.horario,
    repeatDaily: dados.repetir === 'daily'
  };
}

export const alarmesService = {
  async listar() {
    const response = await api.get('/alarms');

    return response.data
      .map(adaptarAlarme)
      .sort((a, b) => new Date(a.horario) - new Date(b.horario));
  },

  async salvar(dados) {
    const payload = prepararDados(dados);

    const response = dados.id
      ? await api.put(`/alarms/${dados.id}`, payload)
      : await api.post('/alarms', payload);

    return adaptarAlarme(response.data);
  },

  async excluir(id) {
    await api.delete(`/alarms/${id}`);
  },

  async atualizar(id, changes) {
    const payload = {};

    if (changes.horario !== undefined) {
      payload.time = changes.horario;
    }

    if (changes.repetir !== undefined) {
      payload.repeatDaily = changes.repetir === 'daily';
    }

    if (changes.ativo !== undefined) {
      payload.active = changes.ativo;
    }

    const response = await api.put(`/alarms/${id}`, payload);

    return adaptarAlarme(response.data);
  }
};
