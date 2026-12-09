import type { RouteRecordRaw } from 'vue-router';

const indexPage = () => import('@/pages/IndexPage.vue');

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: indexPage },
      { path: 'projects', name: 'projects', component: indexPage },
      { path: 'skills', name: 'skills', component: indexPage },
      { path: 'about', name: 'about', component: indexPage },
      { path: 'contact', name: 'contact', component: indexPage },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
];

export default routes;
