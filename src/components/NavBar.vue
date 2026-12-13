<script setup>
import { useAtlasStore } from '../stores/atlas'
const store = useAtlasStore()
const links = [
  { to: '/', label: 'Domov' },
  { to: '/objekty', label: 'Planéty a mesiace' },
  { to: '/misie', label: 'Misie' },
  { to: '/porovnanie', label: 'Porovnanie' }
]
</script>

<template>
  <header class="nav">
    <RouterLink to="/" class="brand">🪐 Vesmírny atlas</RouterLink>
    <nav>
      <RouterLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</RouterLink>
    </nav>
    <span class="badge" title="Obľúbené">★ {{ store.favorites.length }}</span>
  </header>
</template>
