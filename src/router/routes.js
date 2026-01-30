const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'inicio', component: () => import('pages/Inicio.vue') },
      { path: 'portafolio', name: 'portafolio', component: () => import('pages/Portafolio.vue') },
      { path: 'blog', name: 'blog', component: () => import('pages/Blog.vue') },
      { path: 'nosotros', name: 'nosotros', component: () => import('pages/Nosotros.vue') },
      { path: 'servicios', name: 'servicios', component: () => import('pages/Servicios.vue') },
      { path: 'contacto', name: 'contacto', component: () => import('pages/Contacto.vue') }
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
