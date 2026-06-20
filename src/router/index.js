import { createRouter, createWebHistory } from 'vue-router'
import CadastroMedicamento from '../components/CadastroMedicamento.vue'
import ListaMedicamentos from '../components/ListaMedicamentos.vue'
//import EditarMedicamento from '../components/EditarMedicamento.vue'
import Receitas from '../components/Receitas.vue'
import Alarmes from '../components/Alarmes.vue' 

const routes = [
    { path: '/lista', component: ListaMedicamentos },
    { path: '/cadastro', component: CadastroMedicamento },
    //{ path: '/receitas', component: Receitas },
    { path: '/alarmes', component: Alarmes }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
