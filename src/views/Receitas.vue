<template>
  <section class="page-intro-row">
    <p class="muted">Organize e consulte suas receitas médicas.</p>
  </section>

  <section class="content-grid recipes-layout">
    <form class="panel form-panel" @submit.prevent="adicionar">
      <p class="eyebrow">NOVA RECEITA</p>
      <h2>Adicionar receita</h2>

      <label>
        Título ou identificação
        <input
          v-model.trim="form.titulo"
          required
          maxlength="120"
          placeholder="Ex.: Receita cardiologista"
        />
      </label>

      <label>
        Medicamento relacionado
        <select v-model="form.medicamentoId" required>
          <option value="" disabled>Selecione um medicamento</option>
          <option
            v-for="medicamento in medicamentos"
            :key="medicamento.id"
            :value="String(medicamento.id)"
          >
            {{ medicamento.nome }}
            {{ medicamento.dosagem ? ` - ${medicamento.dosagem}` : "" }}
          </option>
        </select>
      </label>

      <label>
        Data da receita
        <input v-model="form.data" type="date" />
      </label>

      <label>
        Observações
        <textarea
          v-model.trim="form.observacoes"
          rows="4"
          maxlength="1000"
          placeholder="Médico, orientações ou informações úteis"
        ></textarea>
      </label>

      <label>
        Arquivo da receita
        <input
          ref="arquivoInput"
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
          required
          @change="selecionarArquivo"
        />
      </label>

      <p class="form-hint">
        Formatos aceitos: PDF, PNG e JPG. Tamanho máximo: 10 MB.
      </p>

      <p v-if="erro" class="form-error">{{ erro }}</p>

      <button
        class="button button-primary"
        type="submit"
        :disabled="salvando || !medicamentos.length"
      >
        {{ salvando ? "Enviando..." : "Salvar receita" }}
      </button>

      <p v-if="!medicamentos.length" class="form-hint">
        Cadastre um medicamento antes de adicionar uma receita.
      </p>
    </form>

    <article class="panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">ARQUIVO PESSOAL</p>
          <h3>Minhas receitas</h3>
        </div>
        <span class="count-badge">{{ receitas.length }}</span>
      </div>

      <p v-if="erroLista" class="form-error">{{ erroLista }}</p>

      <div v-if="carregando" class="empty-state compact">
        Carregando receitas...
      </div>

      <div v-else-if="!receitas.length" class="empty-state compact">
        <span>▤</span>
        <strong>Nenhuma receita cadastrada</strong>
        <p>Adicione uma receita para manter suas informações organizadas.</p>
      </div>

      <div v-else class="simple-list">
        <div v-for="r in receitas" :key="r.id" class="simple-list-item">
          <span class="recipe-avatar">▤</span>

          <div class="list-main">
            <strong>{{ r.titulo }}</strong>

            <small>
              {{ r.data ? formatDate(r.data) : "Data não informada" }}
            </small>

            <small v-if="r.medicamento">
              Medicamento: {{ r.medicamento.nome }}
            </small>

            <small v-if="r.observacoes">
              {{ r.observacoes }}
            </small>

            <small v-if="r.nomeArquivo"> Arquivo: {{ r.nomeArquivo }} </small>

            <div class="recipe-actions">
              <button
                type="button"
                class="button button-primary"
                :disabled="abrindoId === r.id"
                @click="abrirArquivo(r)"
              >
                {{ abrindoId === r.id ? "Abrindo..." : "Visualizar" }}
              </button>

              <button
                type="button"
                class="icon-button danger"
                aria-label="Excluir receita"
                :disabled="excluindoId === r.id"
                @click="excluir(r.id)"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, reactive, ref } from "vue";
import { receitasService } from "../services/receitas";
import { medicamentosService } from "../services/medicamentos";

const receitas = ref([]);
const medicamentos = ref([]);

const carregando = ref(true);
const salvando = ref(false);
const abrindoId = ref(null);
const excluindoId = ref(null);

const erro = ref("");
const erroLista = ref("");
const arquivoInput = ref(null);

const urlsAbertas = new Set();

const form = reactive({
  titulo: "",
  medicamentoId: "",
  data: "",
  observacoes: "",
  arquivo: null,
});

async function carregar() {
  carregando.value = true;
  erroLista.value = "";

  try {
    const [listaReceitas, listaMedicamentos] = await Promise.all([
      receitasService.listar(),
      medicamentosService.listar(),
    ]);

    receitas.value = listaReceitas;
    medicamentos.value = listaMedicamentos;
  } catch (error) {
    console.error(error);
    erroLista.value = "Não foi possível carregar as receitas.";
  } finally {
    carregando.value = false;
  }
}

function selecionarArquivo(event) {
  erro.value = "";

  const arquivo = event.target.files?.[0];

  if (!arquivo) {
    form.arquivo = null;
    return;
  }

  const tiposPermitidos = ["application/pdf", "image/png", "image/jpeg"];

  if (!tiposPermitidos.includes(arquivo.type)) {
    erro.value = "Selecione um arquivo PDF, PNG ou JPG.";
    form.arquivo = null;
    event.target.value = "";
    return;
  }

  if (arquivo.size > 10 * 1024 * 1024) {
    erro.value = "O arquivo deve ter no máximo 10 MB.";
    form.arquivo = null;
    event.target.value = "";
    return;
  }

  form.arquivo = arquivo;
}

async function adicionar() {
  erro.value = "";

  if (!form.titulo.trim()) {
    erro.value = "Informe o título da receita.";
    return;
  }

  if (!form.medicamentoId) {
    erro.value = "Selecione um medicamento.";
    return;
  }

  if (!form.arquivo) {
    erro.value = "Selecione o arquivo da receita.";
    return;
  }

  salvando.value = true;

  try {
    await receitasService.adicionar({
      ...form,
      medicamentoId: Number(form.medicamentoId),
    });

    Object.assign(form, {
      titulo: "",
      medicamentoId: "",
      data: "",
      observacoes: "",
      arquivo: null,
    });

    if (arquivoInput.value) {
      arquivoInput.value.value = "";
    }

    await carregar();
  } catch (error) {
    console.error(error);
    erro.value =
      error.response?.data?.message || "Não foi possível cadastrar a receita.";
  } finally {
    salvando.value = false;
  }
}

async function abrirArquivo(receita) {
  abrindoId.value = receita.id;
  erro.value = "";

  try {
    const blob = await receitasService.obterArquivo(receita.id);

    const url = URL.createObjectURL(blob);
    urlsAbertas.add(url);

    const novaAba = window.open(url, "_blank", "noopener");

    if (!novaAba) {
      const link = document.createElement("a");
      link.href = url;
      link.download = receita.nomeArquivo || `receita-${receita.id}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  } catch (error) {
    console.error(error);
    erro.value =
      error.response?.data?.message || "Não foi possível abrir o arquivo.";
  } finally {
    abrindoId.value = null;
  }
}

async function excluir(id) {
  if (!confirm("Excluir esta receita e seu arquivo?")) return;

  excluindoId.value = id;
  erro.value = "";

  try {
    await receitasService.excluir(id);
    receitas.value = receitas.value.filter((r) => r.id !== id);
  } catch (error) {
    console.error(error);
    erro.value =
      error.response?.data?.message || "Não foi possível excluir a receita.";
  } finally {
    excluindoId.value = null;
  }
}

function formatDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR");
}

onMounted(carregar);

onBeforeUnmount(() => {
  for (const url of urlsAbertas) {
    URL.revokeObjectURL(url);
  }
});
</script>
