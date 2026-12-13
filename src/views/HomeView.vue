<script setup>
import { computed } from 'vue'
import { useAtlasStore } from '../stores/atlas'
import PlanetCard from '../components/PlanetCard.vue'

const store = useAtlasStore()
const featured = computed(() => store.objects.filter(o => ['zem', 'mars', 'jupiter'].includes(o.id)))
</script>

<template>
  <section class="hero">
    <h1>Vesmírny atlas</h1>
    <p>Prehľad planét, mesiacov a vesmírnych misií. Ukladaj si obľúbené objekty, hodnoť ich a porovnávaj.</p>
    <div class="row center">
      <RouterLink class="btn" to="/objekty">Preskúmať objekty</RouterLink>
      <RouterLink class="btn ghost" to="/misie">Vesmírne misie</RouterLink>
    </div>
    <p class="stats">{{ store.objects.length }} objektov · {{ store.missions.length }} misií</p>
  </section>
  <h2>Odporúčané</h2>
  <div class="grid">
    <PlanetCard
      v-for="o in featured" :key="o.id" :object="o"
      :favorite="store.isFavorite(o.id)" :compared="store.isCompared(o.id)" :rating="store.ratings[o.id] ?? 0"
      @toggle-favorite="store.toggleFavorite(o.id)" @toggle-compare="store.toggleCompare(o.id)"
      @rate="store.setRating(o.id, $event)"
    />
  </div>
</template>
