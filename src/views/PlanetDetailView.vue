<script setup>
import { computed } from 'vue'
import { useAtlasStore } from '../stores/atlas'
import RatingStars from '../components/RatingStars.vue'
import PlanetImage from '../components/PlanetImage.vue'

const props = defineProps({ id: { type: String, required: true } })
const store = useAtlasStore()
const object = computed(() => store.getObject(props.id))
const rating = computed({
  get: () => store.ratings[props.id] ?? 0,
  set: v => store.setRating(props.id, v)
})
</script>

<template>
  <RouterLink to="/objekty" class="muted">← Späť na zoznam</RouterLink>
  <section v-if="object" class="detail">
    <PlanetImage :object="object" :size="260" />
    <div>
      <h1>{{ object.name }}</h1>
      <p class="muted">{{ object.type }}</p>
      <p>{{ object.description }}</p>
      <ul class="facts">
        <li><strong>Priemer:</strong> {{ object.diameter.toLocaleString('sk-SK') }} km</li>
        <li><strong>Vzdialenosť od Slnka:</strong> {{ object.distance }} mil. km</li>
        <li><strong>Obežná doba:</strong> {{ object.orbit.toLocaleString('sk-SK') }} dní</li>
        <li><strong>Teplota:</strong> {{ object.temp }} °C</li>
        <li><strong>Mesiace:</strong> {{ object.moons }}</li>
      </ul>
      <RatingStars v-model="rating" />
      <div class="row">
        <button class="btn ghost" type="button" @click="store.toggleFavorite(object.id)">{{ store.isFavorite(object.id) ? '★ Obľúbené' : '☆ Obľúbiť' }}</button>
        <button class="btn" type="button" @click="store.toggleCompare(object.id)">{{ store.isCompared(object.id) ? '✓ V porovnaní' : '+ Porovnať' }}</button>
      </div>
    </div>
  </section>
  <p v-else>Objekt sa nenašiel.</p>
</template>
