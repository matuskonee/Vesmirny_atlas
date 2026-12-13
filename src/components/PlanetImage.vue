<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  object: { type: Object, required: true },
  size: { type: Number, default: 90 }
})
// ak sa fotka nenačíta, zobrazí sa farebná guľa
const failed = ref(false)
watch(() => props.object.id, () => { failed.value = false })
</script>

<template>
  <div class="orb" :style="{ width: size + 'px', height: size + 'px' }">
    <img
      v-if="object.image && !failed" :src="object.image" :alt="object.name"
      loading="lazy" @error="failed = true"
    />
    <div
      v-else class="fallback"
      :style="{ background: `radial-gradient(circle at 30% 30%, #fff8, ${object.color} 55%, #000)` }"
    ></div>
  </div>
</template>
