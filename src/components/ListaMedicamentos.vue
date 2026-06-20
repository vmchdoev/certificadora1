<template>
    <div>
    <h2>Lista de Medicamentos</h2>
    <div v-if="mensagem" class="alerta">{{ mensagem }}</div>
    <div v-if="lista.length === 0">
        <p>Não há medicamentos disponíveis.</p>
    </div>
    <div v-if="modalRemover" class="modal-overlay">
    <div class="modal">
        <p>Tem certeza que deseja remover este medicamento?</p>
        <div class="modal-buttons">
            <button class="confirmar" @click="confirmarRemocao">Sim, remover</button>
            <button class="cancelar" @click="cancelarRemocao">Cancelar</button>
        </div>
    </div>
</div>
    <div v-if="mensagem" :class="['alerta', tipoMensagem]">
        {{ mensagem }}
    </div>
    <div class="lista-container">
    <div v-for="(item, index) in lista" :key="index" class="item-card">
        <div class="item-info"><strong>{{ item.nome }}</strong></div>
        <div class="item-info">Dosagem: {{ item.dosagem }}</div>
        <div class="item-info">Horário: {{ item.horario }}</div>
        <div class="item-info">Quantidade: {{ item.quantidade }}</div>
        <div class="item-actions">
            <button class="btn-remover" @click="abrirModalRemover(index)">Remover</button>
            <button class="btn-editar" @click="editarMedicamento(index)">Editar</button>
        </div>

    </div>
</div>

    </div>
</template>

<script>
export default {
    data() {
        return {
            lista: [],
            mensagem: '',
            modalRemover: false,
            indiceRemover: null
        };
    },

    mounted() {
        this.carregarLista();
        if (this.$route.query.sucesso === 'editado') {
            this.tipoMensagem = 'sucesso';
            this.mensagem = 'Medicamento editado com sucesso!';
            setTimeout(() => {
                this.mensagem = '';
            }, 2000);
        }
    },

    methods: {
        carregarLista() {
            const listaSalva = localStorage.getItem('medicamentos');
            this.lista = JSON.parse(localStorage.getItem('medicamentos') || '[]');

        },

        removerMedicamento(index) {
            this.lista.splice(index, 1);
            localStorage.setItem('medicamentos', JSON.stringify(this.lista));
            this.tipoMensagem = 'erro';
            this.mensagem = 'Medicamento removido com sucesso!';
            setTimeout(() => {
                this.mensagem = '';
            }, 2000);
        },

        editarMedicamento(index) {
            const medicamento = this.lista[index];
            localStorage.setItem('indiceEdicao', index);
            localStorage.setItem('medicamentoEmEdicao', JSON.stringify(medicamento));
            this.$router.push('/cadastro');
        },

        abrirModalRemover(index) {
            this.indiceParaRemover = index;
            this.modalRemover = true;
        },

        cancelarRemocao() {
            this.modalRemover = false;
            this.indiceParaRemover = null;
        },

        confirmarRemocao() {
            this.removerMedicamento(this.indiceParaRemover);
            this.modalRemover = false;
            this.indiceParaRemover = null;
        },

    }
}
</script>


<style scoped>
    .fade-enter-active, .fade-leave-active {
        transition: all 0.3s ease;
    }
    .fade-enter, .fade-leave-to {
        opacity: 0;
        transform: translateX(-10px);
    }
.alerta {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 10px 14px;
    border-radius: 6px;
    font-size: 14px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    opacity: 0;
    animation: fadeInOut 2s forwards;
    z-index: 999;
}

@keyframes fadeInOut {
    0% { opacity: 0; transform: translateY(-10px); }
    10% { opacity: 1; transform: translateY(0); }
    90% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(-10px); }
}

    li {
        margin: 10px 0;
        padding: 10px;
        border: 1px solid #ccc;
        border-radius: 5px;
    }
    button {
        margin-left: 10px;
        padding: 5px 10px;
        background-color: #ff4d4d;
        color: white;
        border: none;
        border-radius: 3px;
        cursor: pointer;
    }
    .alerta {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 10px 14px;
    border-radius: 6px;
    font-size: 14px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    opacity: 0;
    animation: fadeInOut 2s forwards;
    z-index: 999;
    }
    .alerta-remover {
        background: #ff4d4d;
    }
    .alerta-salvar {
        background: #4CAF50;
    }
    @keyframes fadeInOut {
    0% { opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { opacity: 0; }
}
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    .modal {
        background: white;
        padding: 20px;
        border-radius: 8px;
        text-align: center;
        width: 300px;
    }
    .modal-buttons {
        margin-top: 20px;
        display: flex;
        justify-content: space-around;
    }
    .confirmar {
        background-color: #4CAF50;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
    }
    .cancelar {
        background-color: #ff4d4d;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
    }
    .lista-container {
        width: 100%;
        max-width: 500px;
        margin: 20px auto;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 12px;
    }

    .item-card {
        background: #1e1e1e;
        border: 1px solid #333;
        padding: 14px 16px;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        transition: 0.2s;
        width: 100%;
    }

    .item-card:hover {
        border-color: #4CAF50;
        transform: translateY(-2px);
    }

    .item-info {
        font-size: 14px;
        color: #ddd;
    }

    .item-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 8px;
    }

    .btn-remover {
        background: #f44336;
        border: none;
        padding: 6px 10px;
        border-radius: 4px;
        color: white;
        cursor: pointer;
        transition: 0.2s;
    }

    .btn-remover:hover {
        background: #d32f2f;
    }

    .btn-editar {
        background: #2196F3;
        border: none;
        padding: 6px 10px;
        border-radius: 4px;
        color: white;
        cursor: pointer;
        transition: 0.2s;
    }

    .btn-editar:hover {
        background: #1976D2;
    }
    .sucesso {
        background: #4CAF50;
    }
    .erro {
        background: #f44336;
    }
</style>
