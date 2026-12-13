<script setup>
import { useAtlasStore, MAX_COMPARE } from '../stores/atlas'
import CompareTable from '../components/CompareTable.vue'

const store = useAtlasStore()
</script>

<template>
  <h1>Porovnanie</h1>
  <p class="muted">Vybrané: {{ store.comparedObjects.length }} / {{ MAX_COMPARE }}</p>
  <template v-if="store.comparedObjects.length">
    <CompareTable :objects="store.comparedObjects" @remove="store.toggleCompare" />
    <button class="btn ghost" type="button" @click="store.clearCompare">Vymazať výber</button>
  </template>
  <p v-else>Zatiaľ nič nevybraté. Pridaj objekty cez tlačidlo „Porovnať“ <RouterLink to="/objekty">v zozname</RouterLink>.</p>
</template>
