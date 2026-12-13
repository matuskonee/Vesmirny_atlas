<script setup>
import { useAtlasStore } from '../stores/atlas'
import PlanetCard from '../components/PlanetCard.vue'
import TypeFilter from '../components/TypeFilter.vue'

const store = useAtlasStore()
</script>

<template>
  <h1>Planéty a mesiace</h1>
  <TypeFilter
    v-model:type="store.typeFilter" v-model:search="store.search" v-model:only-favorites="store.onlyFavorites"
    :types="store.types" @reset="store.resetFilters"
  />
  <p class="muted">Nájdené: {{ store.filteredObjects.length }}</p>
  <div class="grid">
    <PlanetCard
      v-for="o in store.filteredObjects" :key="o.id" :object="o"
      :favorite="store.isFavorite(o.id)" :compared="store.isCompared(o.id)" :rating="store.ratings[o.id] ?? 0"
      @toggle-favorite="store.toggleFavorite(o.id)" @toggle-compare="store.toggleCompare(o.id)"
      @rate="store.setRating(o.id, $event)"
    />
  </div>
  <p v-if="!store.filteredObjects.length" class="muted">Nič sa nenašlo. Skús zmeniť filter.</p>
</template>
