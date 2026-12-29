<template>
  <div v-if="autenticado" class="app-shell">
    <aside class="sidebar">
      <RouterLink to="/" class="brand" aria-label="Vida+ início">
        <span class="brand-mark">v+</span>
        <span>vida<span class="brand-plus">+</span></span>
      </RouterLink>

      <p class="nav-caption">MENU PRINCIPAL</p>

      <nav class="main-nav" aria-label="Navegação principal">
        <RouterLink to="/" class="nav-link">
          <span class="nav-icon">⌂</span> Visão geral
        </RouterLink>

        <RouterLink to="/medicamentos" class="nav-link">
          <span class="nav-icon">✚</span> Medicamentos
        </RouterLink>

        <RouterLink to="/alarmes" class="nav-link">
          <span class="nav-icon">◷</span> Alarmes
        </RouterLink>

        <RouterLink to="/receitas" class="nav-link">
          <span class="nav-icon">▤</span> Receitas
        </RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <div class="help-card">
          <span class="help-icon">♡</span>
          <strong>Cuide de você</strong>
          <p>Pequenos cuidados fazem a diferença todos os dias.</p>
        </div>

        <span class="version-label">VIDA+ · SISTEMA INTEGRADO</span>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <div>
          <p class="eyebrow">SUA SAÚDE, MAIS ORGANIZADA</p>
          <h1>{{ pageTitle }}</h1>
        </div>

        <div class="topbar-user">
          <div class="user-info">
            <strong>{{ usuario?.name || "Usuário" }}</strong>
            <span>Conectado</span>
          </div>

          <button class="button button-secondary" type="button" @click="sair">
            Sair
          </button>
        </div>
      </header>

      <div class="page-content">
        <RouterView />
      </div>

      <footer class="footer">
        Vida+ <span>·</span> Organizar o cuidado é cuidar melhor.
      </footer>
    </main>
  </div>

  <RouterView v-else />
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter, RouterLink, RouterView } from "vue-router";
import { authService } from "./services/auth";

const route = useRoute();
const router = useRouter();

const autenticado = computed(() => authService.isAuthenticated());
const usuario = ref(authService.getUser());

const pageTitle = computed(
  () =>
    ({
      dashboard: "Visão geral",
      medicamentos: "Medicamentos",
      "medicamento-novo": "Novo medicamento",
      "medicamento-editar": "Editar medicamento",
      alarmes: "Meus alarmes",
      receitas: "Receitas digitais",
    })[route.name] || "Vida+",
);

watch(
  () => route.fullPath,
  () => {
    usuario.value = authService.getUser();
  },
);

function sair() {
  authService.logout();
  usuario.value = null;
  router.push("/login");
}
</script>

<style scoped>
.topbar-user {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  flex-direction: column;
  text-align: right;
  gap: 3px;
}

.user-info span {
  font-size: 12px;
  color: var(--text-muted, #777);
}

@media (max-width: 600px) {
  .topbar-user {
    gap: 8px;
  }

  .user-info {
    font-size: 12px;
  }
}
</style>
