<template>
  <section class="page-intro-row">
    <div>
      <p class="muted">Gerencie os medicamentos da sua rotina.</p>
    </div>
    <RouterLink to="/medicamentos/novo" class="button button-primary">
      ＋ Novo medicamento
    </RouterLink>
  </section>

  <!-- MENSAGENS DE CARREGAMENTO E ERRO -->
  <p v-if="carregando">Carregando medicamentos...</p>
  <p v-if="erro" class="form-error" role="alert">{{ erro }}</p>

  <div v-if="!carregando && !items.length" class="panel empty-state page-empty">
    <span>✚</span>
    <h3>Sua lista está vazia</h3>
    <p>Adicione medicamentos para acompanhar dosagens e quantidades.</p>
    <RouterLink to="/medicamentos/novo" class="button button-primary">
      Cadastrar medicamento
    </RouterLink>
  </div>

  <section v-else-if="items.length" class="medicine-grid">
    <article v-for="item in items" :key="item.id" class="medicine-card panel">
      <div class="medicine-card-top">
        <span class="medicine-avatar large">✚</span>
        <span class="quantity-pill" :class="{ low: Number(item.quantidade) <= 5 }">
          {{ item.quantidade }} unidades
        </span>
      </div>

      <h3>{{ item.nome }}</h3>
      <p class="muted">{{ item.dosagem || 'Dosagem não informada' }}</p>

      <div class="medicine-meta">
        <span>Horário habitual</span>
        <strong>{{ item.horario || 'Não informado' }}</strong>
      </div>

      <div v-if="item.observacoes" class="medicine-notes">
        {{ item.observacoes }}
      </div>

      <div class="card-actions">
        <RouterLink :to="`/medicamentos/${item.id}/editar`" class="button button-secondary">
          Editar
        </RouterLink>
        <button class="button button-danger-ghost" @click="excluir(item)">
          Excluir
        </button>
      </div>
    </article>
  </section>

  <p v-if="feedback" class="feedback" role="status">{{ feedback }}</p>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { medicamentosService } from '../services/medicamentos'

const items = ref([])
const feedback = ref('')
const erro = ref('')
const carregando = ref(false)

async function carregar() {
  carregando.value = true
  erro.value = ''

  try {
    items.value = await medicamentosService.listar()
  } catch (error) {
    erro.value = error.response?.data?.message ||
      'Não foi possível carregar os medicamentos.'
  } finally {
    carregando.value = false
  }
}

async function excluir(item) {
  if (!window.confirm(
    `Deseja excluir ${item.nome}? Os alarmes associados também serão removidos.`
  )) return

  try {
    await medicamentosService.excluir(item.id)
    await carregar()
    feedback.value = 'Medicamento removido.'
  } catch (error) {
    erro.value = error.response?.data?.message ||
      'Não foi possível excluir o medicamento.'
  }
}

onMounted(carregar)
</script>

