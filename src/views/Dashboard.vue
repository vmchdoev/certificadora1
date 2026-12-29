<template>
  <section class="welcome-row">
    <div>
      <p class="eyebrow">BEM-VINDO AO VIDA+</p>
      <h2>Seu cuidado em um só lugar.</h2>
      <p class="muted">
        Acompanhe seus medicamentos e mantenha sua rotina organizada.
      </p>
    </div>
    <RouterLink class="button button-primary" to="/medicamentos/novo"
      >＋ Adicionar medicamento</RouterLink
    >
  </section>

  <section class="stats-grid">
    <article class="stat-card">
      <span class="stat-icon green">✚</span>
      <div>
        <span class="stat-label">Medicamentos cadastrados</span
        ><strong>{{ medicamentos.length }}</strong>
      </div>
    </article>
    <article class="stat-card">
      <span class="stat-icon blue">◷</span>
      <div>
        <span class="stat-label">Alarmes ativos</span
        ><strong>{{ alarmes.filter((a) => a.ativo).length }}</strong>
      </div>
    </article>
    <article class="stat-card">
      <span class="stat-icon amber">▤</span>
      <div>
        <span class="stat-label">Receitas salvas</span
        ><strong>{{ receitas.length }}</strong>
      </div>
    </article>
  </section>

  <section class="content-grid">
    <article class="panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">ACOMPANHAMENTO</p>
          <h3>Seus medicamentos</h3>
        </div>
        <RouterLink to="/medicamentos" class="text-link"
          >Ver todos →</RouterLink
        >
      </div>
      <div v-if="!medicamentos.length" class="empty-state">
        <span>✚</span><strong>Nenhum medicamento por aqui</strong>
        <p>Cadastre seu primeiro medicamento para começar.</p>
        <RouterLink to="/medicamentos/novo" class="button button-secondary"
          >Cadastrar medicamento</RouterLink
        >
      </div>
      <div v-else class="simple-list">
        <div
          v-for="item in medicamentos.slice(0, 5)"
          :key="item.id"
          class="simple-list-item"
        >
          <span class="medicine-avatar">✚</span>
          <div class="list-main">
            <strong>{{ item.nome }}</strong
            ><small>{{ item.dosagem || "Dosagem não informada" }}</small>
          </div>
          <span class="quantity-pill">{{ item.quantidade }} un.</span>
        </div>
      </div>
    </article>
    <article class="panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">ROTINA</p>
          <h3>Próximos alarmes</h3>
        </div>
        <RouterLink to="/alarmes" class="text-link">Gerenciar →</RouterLink>
      </div>
      <div v-if="!proximosAlarmes.length" class="empty-state compact">
        <span>◷</span><strong>Nenhum alarme cadastrado</strong>
        <p>Configure lembretes para seus horários.</p>
        <RouterLink to="/alarmes" class="text-link"
          >Criar primeiro alarme →</RouterLink
        >
      </div>
      <div v-else class="simple-list">
        <div
          v-for="alarme in proximosAlarmes"
          :key="alarme.id"
          class="simple-list-item"
        >
          <span class="time-avatar">◷</span>
          <div class="list-main">
            <strong>{{ nomeMedicamento(alarme.medicamentoId) }}</strong
            ><small>{{
              alarme.repetir === "daily" ? "Todos os dias" : "Lembrete único"
            }}</small>
          </div>
          <time class="time-label">{{ formatTime(alarme.horario) }}</time>
        </div>
      </div>
    </article>
  </section>
  <p class="local-note">
    ⓘ Esta versão utiliza armazenamento local do navegador. Seus dados ainda não
    são sincronizados entre dispositivos.
  </p>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { medicamentosService } from "../services/medicamentos";
import { alarmesService } from "../services/alarmes";
import { receitasService } from "../services/receitas";

const medicamentos = ref([]);
const alarmes = ref([]);
const receitas = ref([]);
const proximosAlarmes = computed(() =>
  alarmes.value.filter((a) => a.ativo).slice(0, 4),
);

async function carregar() {
  try {
    medicamentos.value = await medicamentosService.listar();
  } catch (error) {
    console.error("Erro ao carregar medicamentos:", error);
    medicamentos.value = [];
  }

  try {
    alarmes.value = await alarmesService.listar();
  } catch (error) {
    console.error("Erro ao carregar alarmes:", error);
    alarmes.value = [];
  }

  try {
    receitas.value = await receitasService.listar();
  } catch (error) {
    console.error("Erro ao carregar receitas:", error);
    receitas.value = [];
  }
}
function nomeMedicamento(id) {
  return (
    medicamentos.value.find((m) => m.id === id)?.nome || "Medicamento removido"
  );
}
function formatTime(value) {
  return new Date(value).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
onMounted(carregar);
</script>
