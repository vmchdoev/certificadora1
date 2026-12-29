import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '../services/auth'

import Login from '../views/login.vue'
import CadastroUsuario from '../views/CadastroUsuario.vue'
import Dashboard from '../views/Dashboard.vue'
import Medicamentos from '../views/Medicamentos.vue'
import CadastroMedicamento from '../views/CadastroMedicamento.vue'
import Alarmes from '../views/Alarmes.vue'
import Receitas from '../views/Receitas.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { guestOnly: true }
  },
  {
    path: '/cadastro',
    name: 'cadastro',
    component: CadastroUsuario,
    meta: { guestOnly: true }
  },
  {
    path: '/',
    name: 'dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/medicamentos',
    name: 'medicamentos',
    component: Medicamentos,
    meta: { requiresAuth: true }
  },
  {
    path: '/medicamentos/novo',
    name: 'medicamento-novo',
    component: CadastroMedicamento,
    meta: { requiresAuth: true }
  },
  {
    path: '/alarmes',
    name: 'alarmes',
    component: Alarmes,
    meta: { requiresAuth: true }
  },
  {
    path: '/receitas',
    name: 'receitas',
    component: Receitas,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const autenticado = authService.isAuthenticated()

  if (to.meta.requiresAuth && !autenticado) {
    return '/login'
  }

  if (to.meta.guestOnly && autenticado) {
    return '/'
  }
})

export default router