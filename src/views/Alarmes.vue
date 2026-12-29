<template>
  <section class="page-intro-row">
    <p class="muted">Configure lembretes associados aos seus medicamentos.</p>
    <button class="button button-primary" @click="novo">＋ Novo alarme</button>
  </section>
  <section class="content-grid alarms-layout">
    <form class="panel form-panel" @submit.prevent="salvar">
      <div>
        <p class="eyebrow">
          {{ form.id ? "EDITAR LEMBRETE" : "NOVO LEMBRETE" }}
        </p>
        <h2>{{ form.id ? "Atualizar alarme" : "Criar alarme" }}</h2>
      </div>
      <label
        >Medicamento
        <select v-model="form.medicamentoId" required>
          <option value="" disabled>Selecione um medicamento</option>
          <option v-for="m in medicamentos" :key="m.id" :value="m.id">
            {{ m.nome }} — {{ m.dosagem }}
          </option>
        </select>
      </label>
      <label
        >Data e horário
        <input v-model="form.horario" type="datetime-local" required
      /></label>
      <label
        >Repetição
        <select v-model="form.repetir">
          <option value="">Não repetir</option>
          <option value="daily">Todos os dias</option>
        </select>
      </label>
      <p v-if="!medicamentos.length" class="form-hint">
        Cadastre um medicamento antes de criar um alarme.
      </p>
      <p v-if="erro" class="form-error" role="alert">{{ erro }}</p>
      <div class="form-actions">
        <button
          class="button button-primary"
          type="submit"
          :disabled="!medicamentos.length"
        >
          {{ form.id ? "Salvar alterações" : "Criar alarme" }}</button
        ><button
          v-if="form.id"
          class="button button-secondary"
          type="button"
          @click="novo"
        >
          Cancelar
        </button>
      </div>
      <p class="local-note">
        Os lembretes desta versão funcionam enquanto o aplicativo estiver aberto
        neste navegador.
      </p>
    </form>
    <article class="panel alarm-list-panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">SUA PROGRAMAÇÃO</p>
          <h3>Alarmes cadastrados</h3>
        </div>
        <span class="count-badge">{{ alarmes.length }}</span>
      </div>
      <div v-if="!alarmes.length" class="empty-state compact">
        <span>◷</span><strong>Nenhum alarme ainda</strong>
        <p>Crie um lembrete para organizar seus horários.</p>
      </div>
      <div v-else class="simple-list">
        <div
          v-for="a in alarmes"
          :key="a.id"
          class="simple-list-item alarm-row"
        >
          <span class="time-avatar">◷</span>
          <div class="list-main">
            <strong>{{ nomeMedicamento(a.medicamentoId) }}</strong
            ><small
              >{{ formatDate(a.horario) }} ·
              {{ a.repetir === "daily" ? "Diariamente" : "Uma vez" }}</small
            >
          </div>
          <div class="row-actions">
            <button
              class="icon-button"
              aria-label="Editar alarme"
              @click="editar(a)"
            >
              ✎</button
            ><button
              class="icon-button danger"
              aria-label="Excluir alarme"
              @click="excluir(a.id)"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
<script setup>
import { onMounted, onUnmounted, reactive, ref } from "vue";
import { alarmesService } from "../services/alarmes";
import { medicamentosService } from "../services/medicamentos";
const alarmes = ref([]);
const medicamentos = ref([]);
const erro = ref("");
const form = reactive({ id: "", medicamentoId: "", horario: "", repetir: "" });
const timers = new Map();
async function carregar() {
  try {
    alarmes.value = await alarmesService.listar();
    medicamentos.value = await medicamentosService.listar();
    agendarTodos();
  } catch (error) {
    erro.value =
      error.response?.data?.message || "Não foi possível carregar os alarmes.";
  }
}
function nomeMedicamento(id) {
  return (
    medicamentos.value.find((m) => m.id === id)?.nome ||
    "Medicamento não encontrado"
  );
}
function formatDate(value) {
  return new Date(value).toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
function novo() {
  Object.assign(form, { id: "", medicamentoId: "", horario: "", repetir: "" });
  erro.value = "";
}
function editar(a) {
  Object.assign(form, a);
  erro.value = "";
}
async function salvar() {
  erro.value = "";

  if (!form.medicamentoId || !form.horario) {
    erro.value = "Selecione o medicamento e informe data e horário.";
    return;
  }

  if (new Date(form.horario).getTime() <= Date.now()) {
    erro.value = "Escolha um horário futuro.";
    return;
  }

  try {
    await alarmesService.salvar({
      ...form,
      medicamentoId: Number(form.medicamentoId),
      ativo: true,
    });

    novo();
    await carregar();
  } catch (error) {
    erro.value =
      error.response?.data?.message || "Não foi possível salvar o alarme.";
  }
}
async function excluir(id) {
  if (!confirm("Excluir este alarme?")) return;

  try {
    await alarmesService.excluir(id);
    await carregar();
  } catch (error) {
    erro.value =
      error.response?.data?.message || "Não foi possível excluir o alarme.";
  }
}
function limparTimers() {
  timers.forEach(clearTimeout);
  timers.clear();
}
function agendarTodos() {
  limparTimers();
  alarmes.value
    .filter((a) => a.ativo)
    .forEach((a) => {
      const delay = new Date(a.horario).getTime() - Date.now();
      if (delay < 0 || delay > 2147483647) return;
      const timer = setTimeout(() => disparar(a), delay);
      timers.set(a.id, timer);
    });
}
async function disparar(a) {
  const nome = nomeMedicamento(a.medicamentoId);

  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Hora do medicamento", { body: nome });
  } else {
    window.alert(`Hora do medicamento: ${nome}`);
  }

  try {
    if (a.repetir === "daily") {
      const next = new Date(new Date(a.horario).getTime() + 86400000)
        .toISOString()
        .slice(0, 16);

      await alarmesService.atualizar(a.id, { horario: next });
    } else {
      await alarmesService.atualizar(a.id, { ativo: false });
    }

    await carregar();
  } catch (error) {
    console.error("Erro ao atualizar alarme:", error);
  }
}
onMounted(() => {
  carregar();
  if ("Notification" in window && Notification.permission === "default")
    Notification.requestPermission().catch(() => {});
});
onUnmounted(limparTimers);
</script>
