import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue';
import User_index from '../views/User/index.vue';
import Api_Doc from '@/views/User/Api_Doc.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: Login
    },
    {
      path: '/user',
      component: User_index,
      children: [
        {
          path: '',
          name: 'User_Api_Doc',
          component: Api_Doc
        },

      ]
    },
  ],
})

export default router
