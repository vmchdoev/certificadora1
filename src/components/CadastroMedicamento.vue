<template>
    <div>
    <h2>{{ indiceEdicao !== null ? 'Editando Medicamento' : 'Cadastro de Medicamentos' }}</h2>
    <div v-if="indiceEdicao !== null" class="editando">
    Você está editando um medicamento.
    </div>
    <div v-if="mensagem" class="alerta">{{ mensagem }}</div>
        <form @submit.prevent="salvarMedicamento">
            <div class="campo">
            <label for="nome">Nome</label>
            <input type="text" id="nome" v-model="medicamento.nome" required>
            </div>
            <div class="campo">
                <label for="dosagem">Dosagem</label>
                <input type="text" id="dosagem" v-model="medicamento.dosagem" required>
            </div>
            <div class="campo">
                <label for="horario">Horário</label>
                <input type="text" id="horario" v-model="medicamento.horario" required>
            </div>
            <div class="campo">
                <label for="quantidade">Quantidade</label>
                <input type="number" id="quantidade" v-model="medicamento.quantidade" required>
            </div>
            <button type="submit" class="btn-salvar">
                {{ indiceEdicao !== null ? 'Salvar alterações' : 'Salvar' }}
            </button>
            <button 
                v-if="indiceEdicao !== null" 
                type="button" 
                @click="cancelarEdicao"
                class="cancelar"
                >Cancelar edição
                </button>
   
        </form>
    </div>
</template>

<script>
export default {
    data() {
        return {
            medicamento: {
                nome: '',
                dosagem: '',
                horario: '',
                quantidade: 0,
            },
            indiceEdicao: null,
            mensagem: ''
        };
    },

    mounted() {
        const item = localStorage.getItem('medicamentoEmEdicao');
        const indice = localStorage.getItem('indiceEdicao');

        if (item && indice !== null) {
            const medicamento = JSON.parse(item);

            this.medicamento = { ...medicamento };
            this.indiceEdicao = Number(indice);
        } else {
            localStorage.removeItem('medicamentoEmEdicao');
            localStorage.removeItem('indiceEdicao');
        }
    },

    methods: {
        salvarMedicamento() {
            let listaMedicamentos = JSON.parse(localStorage.getItem('medicamentos')) || [];

            if (localStorage.getItem('indiceEdicao') !== null) {
            listaMedicamentos[this.indiceEdicao] = { ...this.medicamento };
            localStorage.setItem('medicamentos', JSON.stringify(listaMedicamentos));
            localStorage.removeItem('indiceEdicao');
            localStorage.removeItem('medicamentoEmEdicao');
            this.$router.push({
            path : '/lista',
            query: { sucesso: 'editado' }
            });
            return;
            }


            localStorage.setItem('medicamentos', JSON.stringify(listaMedicamentos));

            this.indiceEdicao = null;
            localStorage.removeItem('medicamentoEmEdicao');
            localStorage.removeItem('indiceEdicao');

            this.medicamento = {
                nome: '',
                dosagem: '',
                horario: '',
                quantidade: 0
            };
            this.mensagem = 'Medicamento salvo com sucesso!';
            setTimeout(() => {
                this.mensagem = '';
            }, 3000);
        },


        cancelarEdicao() {
            this.medicamento = {
                nome: '',
                dosagem: '',
                horario: '',
                quantidade: 0
            };

            this.indiceEdicao = null;
            localStorage.removeItem('medicamentoEmEdicao');
            localStorage.removeItem('indiceEdicao');

            this.$router.push('/lista');
        }
    }
};
</script>

<style scoped>
    div {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    form {
        display: flex;
        flex-direction: column;
        max-width: 400px;
    }
    form div {
        margin-bottom: 10px;
    }

    button {
        padding: 10px;
        background-color: #4CAF50;
        color: white;
        border: none;
        cursor: pointer;
    }
    .editando {
        background: #ffeb3b;
        color: #333;
        padding: 8px 12px;
        border-radius: 4px;
        margin-bottom: 10px;
        font-size: 14px;
        border-left: 4px solid #fbc02d;
    }
    .cancelar {
        margin-top: 10px;
        padding: 8px 12px;
        background: #f44336;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }

    .cancelar:hover {
        background: #d32f2f;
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
        0% { opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { opacity: 0; }
    }
    .cadastro-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px;
    }
    .campo {
        margin-bottom: 15px;
        width: 100%;
        max-width: 400px;
    }
    .campo label {
        display: block;
        margin-bottom: 5px;
        font-weight: bold;
    }
    .campo input {
        width: 100%;
        padding: 8px;
        box-sizing: border-box;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    .campo input:focus {
        border-color: #4CAF50;
        outline: none;
    }
    .btn-salvar {
        padding: 10px 20px;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
    .btn-salvar:hover {
        background-color: #45a049;
    }
    .fade-enter-active,
    .fade-leave-active {
        transition: opacity 0.4s, transform 0.4s;
    }

    .fade-enter-from,
    .fade-leave-to {
        opacity: 0;
        transform: translateY(10px);
    }

    .toast {
        background: #4caf50;
        color: white;
        padding: 12px 16px;
        border-radius: 6px;
        text-align: center;
        margin-top: 15px;
        font-size: 15px;
    }
</style>