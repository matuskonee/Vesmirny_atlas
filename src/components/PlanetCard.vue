<script setup>
import RatingStars from './RatingStars.vue'
import PlanetImage from './PlanetImage.vue'

defineProps({
  object: { type: Object, required: true },
  favorite: Boolean,
  compared: Boolean,
  rating: { type: Number, default: 0 }
})
const emit = defineEmits(['toggle-favorite', 'toggle-compare', 'rate'])
</script>

<template>
  <article class="card">
    <RouterLink :to="`/objekty/${object.id}`" class="card-link">
      <PlanetImage :object="object" :size="110" />
      <h3>{{ object.name }}</h3>
      <p class="muted">{{ object.type }} · Ø {{ object.diameter.toLocaleString('sk-SK') }} km</p>
    </RouterLink>
    <RatingStars :model-value="rating" @update:model-value="emit('rate', $event)" />
    <div class="row">
      <button class="btn ghost" type="button" @click="emit('toggle-favorite')">{{ favorite ? '★ Obľúbené' : '☆ Obľúbiť' }}</button>
      <button class="btn" :class="{ active: compared }" type="button" @click="emit('toggle-compare')">{{ compared ? '✓ V porovnaní' : '+ Porovnať' }}</button>
    </div>
  </article>
</template>
