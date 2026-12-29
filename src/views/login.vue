<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { authService } from "../services/auth";

const router = useRouter();

const form = reactive({
  email: "",
  password: "",
});

const erro = ref("");
const carregando = ref(false);

async function entrar() {
  erro.value = "";

  if (!form.email || !form.password) {
    erro.value = "Informe seu e-mail e sua senha.";
    return;
  }

  carregando.value = true;

  try {
    await authService.login(form.email, form.password);
    router.push("/");
  } catch (error) {
    erro.value =
      error.response?.data?.message || "Não foi possível realizar o login.";
  } finally {
    carregando.value = false;
  }
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card panel">
      <div class="auth-brand">
        <span class="medicine-avatar large">✚</span>
        <h1>Vida+</h1>
        <p class="muted">Cuide melhor da sua rotina.</p>
      </div>

      <h2>Bem-vindo de volta!</h2>
      <p class="muted">Entre na sua conta para continuar.</p>

      <form @submit.prevent="entrar">
        <label for="email">E-mail</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          placeholder="seu@email.com"
          autocomplete="email"
          required
        />

        <label for="password">Senha</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          placeholder="Sua senha"
          autocomplete="current-password"
          required
        />

        <p v-if="erro" class="form-error" role="alert">
          {{ erro }}
        </p>

        <button
          class="button button-primary auth-button"
          type="submit"
          :disabled="carregando"
        >
          {{ carregando ? "Entrando..." : "Entrar" }}
        </button>
      </form>

      <p class="auth-footer">
        Ainda não tem uma conta?
        <RouterLink to="/cadastro">Cadastre-se</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  padding: 32px;
}

.auth-brand {
  text-align: center;
  margin-bottom: 28px;
}

.auth-brand h1 {
  margin: 10px 0 4px;
}

.auth-card h2 {
  margin-bottom: 6px;
}

.auth-card form {
  display: grid;
  gap: 12px;
  margin-top: 24px;
}

.auth-card input {
  width: 100%;
}

.auth-button {
  width: 100%;
  margin-top: 12px;
}

.auth-footer {
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
}
</style>
