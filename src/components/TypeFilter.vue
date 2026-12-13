<script setup>
defineProps({ types: { type: Array, required: true } })
const type = defineModel('type')
const search = defineModel('search')
const onlyFav = defineModel('onlyFavorites')
const emit = defineEmits(['reset'])
</script>

<template>
  <div class="filter">
    <input v-model="search" type="search" placeholder="Hľadať podľa názvu…" />
    <select v-model="type">
      <option v-for="t in types" :key="t" :value="t">{{ t }}</option>
    </select>
    <label class="check"><input v-model="onlyFav" type="checkbox" /> Len obľúbené</label>
    <button class="btn ghost" type="button" @click="emit('reset')">Reset</button>
  </div>
</template>
