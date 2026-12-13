<script setup>
// v-model: modelValue + update:modelValue
defineProps({ modelValue: { type: Number, default: 0 } })
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <span class="stars" role="radiogroup" aria-label="Hodnotenie">
    <button
      v-for="n in 5" :key="n" type="button" class="star"
      :class="{ on: n <= modelValue }" :aria-label="`${n} z 5`"
      @click.stop.prevent="emit('update:modelValue', n)"
    >★</button>
  </span>
</template>
