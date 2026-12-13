<script setup>
import { ref, computed } from 'vue'
import { useAtlasStore } from '../stores/atlas'
import MissionTable from '../components/MissionTable.vue'

const store = useAtlasStore()
const status = ref('všetky')
const statuses = computed(() => ['všetky', ...new Set(store.missions.map(m => m.status))])
const shown = computed(() => store.missions.filter(m => status.value === 'všetky' || m.status === status.value))
</script>

<template>
  <h1>Vesmírne misie</h1>
  <div class="filter">
    <label>Stav misie:
      <select v-model="status"><option v-for="s in statuses" :key="s" :value="s">{{ s }}</option></select>
    </label>
  </div>
  <MissionTable :missions="shown" />
</template>
