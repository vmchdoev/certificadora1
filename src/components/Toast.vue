<template>
  <div v-if="mensagem" :class="['alerta', tipo]" role="status" aria-live="polite">
    <span class="icone" v-if="tipo === 'sucesso'">✔</span>
    <span class="icone" v-if="tipo === 'erro'">✖</span>
    <span class="texto">{{ mensagem }}</span>
  </div>
</template>

<script>
export default {
  name: 'Toast',
  props: {
    mensagem: { type: String, default: '' },
    tipo: { type: String, default: '' } // 'sucesso' | 'erro'
  }
};
</script>

<style scoped>
.alerta {
  position: fixed;
  top: 18px;
  right: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 8px;
  color: #fff;
  z-index: 9999;
  box-shadow: 0 6px 18px rgba(0,0,0,0.12);
  font-size: 14px;
}
.alerta.sucesso { background: #4CAF50; }
.alerta.erro { background: #f44336; }
.alerta .icone { font-weight: 700; }
</style>
