<template>
  <section class="alarms-container">
    <h3>Alarmes</h3>

    <form class="alarme-form" @submit.prevent="onSalvarAlarme">
      <input v-model="form.nome" placeholder="Nome do alarme" required />
      <input v-model="form.horario" type="datetime-local" required />
      <select v-model="form.repetir">
        <option value="">Não repetir</option>
        <option value="daily">Diariamente</option>
      </select>

      <div class="form-actions">
        <button type="submit">{{ form.id ? 'Salvar alteração' : 'Criar alarme' }}</button>
        <button type="button" @click="resetForm" class="btn-cancel">Cancelar</button>
      </div>
    </form>

    <div v-if="alarmes.length === 0" class="vazio">Nenhum alarme cadastrado</div>

    <ul class="lista-alarmes">
      <li v-for="a in alarmes" :key="a.id" class="alarme-item">
        <div class="info">
          <strong>{{ a.nome }}</strong>
          <span>{{ formatHorario(a.horario) }}</span>
          <small v-if="a.repetir === 'daily'">Repetir: diário</small>
        </div>

        <div class="acoes">
          <button @click="editarAlarme(a)">Editar</button>
          <button @click="removerAlarme(a.id)" class="remover">Remover</button>
        </div>
      </li>
    </ul>
  </section>
</template>

<script>
export default {
  name: 'Alarms',
  data() {
    return {
      alarmes: [],
      form: {
        id: null,
        nome: '',
        horario: '',
        repetir: ''
      },
      timersAlarmes: {} // id -> timeoutId
    };
  },
  mounted() {
    this.carregarAlarmes();
    this.carregarEAgendarTodosAlarmes();
  },
  methods: {
    // ---------- utilidades ----------
    gerarId() {
      // id simples e seguro para localStorage
      return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
    },

    formatHorario(iso) {
      try {
        const d = new Date(iso);
        return d.toLocaleString();
      } catch (e) {
        return iso;
      }
    },

    // ---------- localStorage ----------
    carregarAlarmes() {
      this.alarmes = JSON.parse(localStorage.getItem('alarmes') || '[]');
      // ordenar por horário
      this.alarmes.sort((x, y) => new Date(x.horario) - new Date(y.horario));
    },

    salvarAlarmesNoStorage() {
      localStorage.setItem('alarmes', JSON.stringify(this.alarmes));
    },

    // ---------- criar / editar / remover ----------
    onSalvarAlarme() {
      // validação mínima
      if (!this.form.nome || !this.form.horario) {
        this.$emit('toast', { tipo: 'erro', texto: 'Preencha nome e horário.' });
        return;
      }

      if (this.form.id) {
        // editar
        const idx = this.alarmes.findIndex(a => a.id === this.form.id);
        if (idx !== -1) {
          this.alarmes.splice(idx, 1, { ...this.form });
          this.salvarAlarmesNoStorage();
          this.cancelarTimer(this.form.id);
          this.agendarAlarmeNaSessao(this.form);
          this.$emit('toast', { tipo: 'sucesso', texto: 'Alarme atualizado.' });
        }
      } else {
        // novo
        const novo = { ...this.form, id: this.gerarId() };
        this.alarmes.push(novo);
        this.salvarAlarmesNoStorage();
        this.agendarAlarmeNaSessao(novo);
        this.$emit('toast', { tipo: 'sucesso', texto: 'Alarme criado.' });
      }

      this.resetForm();
    },

    editarAlarme(alarme) {
      // clona para o form
      this.form = { ...alarme };
    },

    removerAlarme(id) {
      // cancelar timer e remover do storage
      this.cancelarTimer(id);
      this.alarmes = this.alarmes.filter(a => a.id !== id);
      this.salvarAlarmesNoStorage();
      this.$emit('toast', { tipo: 'erro', texto: 'Alarme removido.' });
    },

    resetForm() {
      this.form = { id: null, nome: '', horario: '', repetir: '' };
    },

    // ---------- timers e notificações (sessão web) ----------
    async pedirPermissaoNotificacao() {
      if (!('Notification' in window)) return false;
      if (Notification.permission === 'granted') return true;
      try {
        const perm = await Notification.requestPermission();
        return perm === 'granted';
      } catch (e) {
        return false;
      }
    },

    mostrarNotificacao(titulo, corpo) {
      if (!('Notification' in window)) return;
      if (Notification.permission !== 'granted') return;
      new Notification(titulo, { body: corpo });
    },

    agendarAlarmeNaSessao(alarme) {
      const agora = Date.now();
      const when = new Date(alarme.horario).getTime();
      let delay = when - agora;

      // se horário já passou
      if (delay <= 0) {
        // dispara imediatamente (ou calcula próximo se repetir)
        this.dispararAlarme(alarme);
        if (alarme.repetir === 'daily') {
          const proximo = when + 24 * 60 * 60 * 1000;
          alarme.horario = new Date(proximo).toISOString();
          this.salvarAlarmesNoStorage();
          this.agendarAlarmeNaSessao(alarme);
        }
        return;
      }

      // limpa timer anterior
      if (this.timersAlarmes[alarme.id]) {
        clearTimeout(this.timersAlarmes[alarme.id]);
      }

      // agenda
      this.timersAlarmes[alarme.id] = setTimeout(async () => {
        await this.dispararAlarme(alarme);

        if (alarme.repetir === 'daily') {
          const proximo = new Date(alarme.horario).getTime() + 24 * 60 * 60 * 1000;
          alarme.horario = new Date(proximo).toISOString();
          this.salvarAlarmesNoStorage();
          this.agendarAlarmeNaSessao(alarme);
        } else {
          delete this.timersAlarmes[alarme.id];
        }
      }, delay);
    },

    async dispararAlarme(alarme) {
      const permitido = await this.pedirPermissaoNotificacao();
      if (permitido) {
        this.mostrarNotificacao(alarme.nome, 'Hora do medicamento');
      } else {
        // fallback visual via evento para o app (ou use this.mensagem se preferir)
        this.$emit('toast', { tipo: 'sucesso', texto: `Alarme: ${alarme.nome}` });
      }

      // tentar tocar som (pode ser bloqueado sem interação)
      try {
        const audio = new Audio('/assets/alarme.mp3'); // coloque o arquivo em public/assets/alarme.mp3
        audio.play().catch(() => {});
      } catch (e) {}
    },

    carregarEAgendarTodosAlarmes() {
      this.carregarAlarmes();
      this.alarmes.forEach(a => this.agendarAlarmeNaSessao(a));
    },

    cancelarTimer(id) {
      if (this.timersAlarmes[id]) {
        clearTimeout(this.timersAlarmes[id]);
        delete this.timersAlarmes[id];
      }
    }
  }
};
</script>

<style scoped>
.alarms-container {
  max-width: 720px;
  margin: 0 auto;
  padding: 16px;
}

.alarme-form {
  display: grid;
  gap: 8px;
  margin-bottom: 12px;
}

.alarme-form input,
.alarme-form select {
  padding: 10px;
  font-size: 14px;
  width: 100%;
  box-sizing: border-box;
}

.form-actions {
  display: flex;
  gap: 8px;
}

.form-actions button {
  padding: 10px 14px;
  border: none;
  background: #1976d2;
  color: #fff;
  border-radius: 6px;
  cursor: pointer;
}

.form-actions .btn-cancel {
  background: #9e9e9e;
}

.lista-alarmes {
  list-style: none;
  padding: 0;
  margin: 0;
}

.alarme-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  background: #fafafa;
  margin-bottom: 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}

.alarme-item .acoes button {
  margin-left: 6px;
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.alarme-item .acoes .remover {
  background: #f44336;
  color: #fff;
}

.vazio {
  color: #666;
  padding: 12px 0;
}
input, button { width: 100%; padding: 12px 14px; font-size: 16px; min-height: 44px; }
</style>
