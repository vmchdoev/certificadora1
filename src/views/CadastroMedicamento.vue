<template>
  <section class="form-layout">
    <form class="panel form-panel" @submit.prevent="salvar">
      <div class="form-heading">
        <span class="medicine-avatar large">✚</span>
        <div>
          <h2>
            {{ editando ? "Editar medicamento" : "Cadastrar medicamento" }}
          </h2>
          <p class="muted">
            Preencha as informações para manter seu tratamento organizado.
          </p>
        </div>
      </div>
      <label
        >Nome do medicamento
        <input
          v-model.trim="form.nome"
          required
          maxlength="120"
          placeholder="Ex.: Paracetamol"
      /></label>
      <div class="form-two-cols">
        <label
          >Dosagem
          <input
            v-model.trim="form.dosagem"
            placeholder="Ex.: 500 mg"
            maxlength="80"
        /></label>
        <label
          >Quantidade em estoque
          <input
            v-model.number="form.quantidade"
            type="number"
            min="0"
            step="1"
            required
        /></label>
      </div>
      <label
        >Horário habitual (opcional) <input v-model="form.horario" type="time"
      /></label>
      <label
        >Observações
        <textarea
          v-model.trim="form.observacoes"
          rows="3"
          maxlength="500"
          placeholder="Orientações ou observações importantes"
        ></textarea>
      </label>
      <p v-if="erro" class="form-error" role="alert">{{ erro }}</p>
      <div class="form-actions">
        <button
          class="button button-primary"
          type="submit"
          :disabled="salvando || carregando"
        >
          {{
            salvando
              ? "Salvando..."
              : editando
                ? "Salvar alterações"
                : "Salvar medicamento"
          }}
        </button>
        ><RouterLink to="/medicamentos" class="button button-secondary"
          >Cancelar</RouterLink
        >
      </div>
    </form>
    <aside class="form-tip">
      <span>♡</span>
      <h3>Uma dica importante</h3>
      <p>
        Mantenha o nome e a dosagem iguais aos informados na embalagem ou
        receita. O Vida+ ajuda na organização, mas não substitui a orientação de
        um profissional de saúde.
      </p>
    </aside>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import { medicamentosService } from "../services/medicamentos";

const route = useRoute();
const router = useRouter();

const editando = computed(() => Boolean(route.params.id));

const form = reactive({
  id: "",
  nome: "",
  dosagem: "",
  quantidade: 0,
  horario: "",
  observacoes: "",
});

const erro = ref("");
const carregando = ref(false);
const salvando = ref(false);

onMounted(async () => {
  if (!editando.value) return;

  carregando.value = true;

  try {
    const item = await medicamentosService.buscar(route.params.id);

    if (!item) {
      router.replace("/medicamentos");
      return;
    }

    Object.assign(form, item);
  } catch (error) {
    erro.value =
      error.response?.data?.message ||
      "Não foi possível carregar o medicamento.";
  } finally {
    carregando.value = false;
  }
});

async function salvar() {
  erro.value = "";

  if (!form.nome.trim()) {
    erro.value = "Informe o nome do medicamento.";
    return;
  }

  if (
    !Number.isInteger(Number(form.quantidade)) ||
    Number(form.quantidade) < 0
  ) {
    erro.value = "Informe uma quantidade válida.";
    return;
  }

  salvando.value = true;

  try {
    await medicamentosService.salvar({
      ...form,
      quantidade: Number(form.quantidade),
    });

    router.push("/medicamentos");
  } catch (error) {
    erro.value =
      error.response?.data?.message || "Não foi possível salvar o medicamento.";
  } finally {
    salvando.value = false;
  }
}
</script>
