<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="las la-bars" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> My Point.click </q-toolbar-title>

        <div>Quasar v{{ $q.version }}</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Essential Links </q-item-label>

        <EssentialLink
          v-for="link in linksList"
          :key="link.title"
          v-bind="link"
          @click="leftDrawerOpen = false"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import EssentialLink from 'components/EssentialLink.vue'

const linksList = [
  {
    title: 'Inicio',
    caption: 'Ir al inicio',
    icon: 'las la-home',
    link: 'inicio',
  },
  {
    title: 'Portafolio',
    caption: 'Ver trabajos con exito!',
    icon: 'las la-briefcase',
    link: 'portafolio',
  },
  {
    title: 'Contactanos',
    caption: 'Envianos un mensaje al WhatsApp',
    icon: 'las la-envelope',
    link: 'contacto',
  },
  {
    title: 'Blog',
    caption: 'Enterate de las ultimas noticias en el ambito de la tecnologia',
    icon: 'las la-blog',
    link: 'blog',
  },
  {
    title: 'Nosotros',
    caption: 'Conoce mas sobre nosotros',
    icon: 'las la-users',
    link: 'nosotros',
  },
  {
    title: 'Servicios',
    caption: 'Si lo imaginas, nosotros lo creamos! Tu imaginación es el límite',
    icon: 'las la-tools',
    link: 'servicios',
  },
  {
    title: 'Linkedin',
    caption: 'Conectemos en linkedin',
    icon: 'lab la-linkedin',
    link: 'https://www.linkedin.com/company/my-point-click/',
  },
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
