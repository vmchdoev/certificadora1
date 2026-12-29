<script setup>
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { authService } from "../services/auth";

const router = useRouter();

const form = reactive({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const erro = ref("");
const carregando = ref(false);

async function cadastrar() {
  erro.value = "";

  if (!form.name.trim() || !form.email || !form.password) {
    erro.value = "Preencha todos os campos.";
    return;
  }

  if (form.password.length < 8) {
    erro.value = "A senha deve ter pelo menos 8 caracteres.";
    return;
  }

  if (form.password !== form.confirmPassword) {
    erro.value = "As senhas não coincidem.";
    return;
  }

  carregando.value = true;

  try {
    await authService.register(
      form.name.trim(),
      form.email.trim(),
      form.password,
    );

    router.push("/login");
  } catch (error) {
    erro.value =
      error.response?.data?.message || "Não foi possível realizar o cadastro.";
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
        <p class="muted">Comece a cuidar melhor da sua saúde.</p>
      </div>

      <h2>Criar conta</h2>
      <p class="muted">Preencha seus dados para começar.</p>

      <form @submit.prevent="cadastrar">
        <label for="name">Nome completo</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          placeholder="Seu nome"
          autocomplete="name"
          required
        />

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
          placeholder="Mínimo de 8 caracteres"
          autocomplete="new-password"
          required
        />

        <label for="confirmPassword">Confirmar senha</label>
        <input
          id="confirmPassword"
          v-model="form.confirmPassword"
          type="password"
          placeholder="Digite a senha novamente"
          autocomplete="new-password"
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
          {{ carregando ? "Criando conta..." : "Criar conta" }}
        </button>
      </form>

      <p class="auth-footer">
        Já possui uma conta?
        <RouterLink to="/login">Entrar</RouterLink>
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
  max-width: 440px;
  padding: 32px;
}

.auth-brand {
  text-align: center;
  margin-bottom: 28px;
}

.auth-brand h1 {
  margin: 10px 0 4px;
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
