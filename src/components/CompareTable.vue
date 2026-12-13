<script setup>
defineProps({ objects: { type: Array, required: true } })
const emit = defineEmits(['remove'])
const rows = [
  { label: 'Typ', key: 'type' },
  { label: 'Priemer (km)', key: 'diameter', num: true },
  { label: 'Vzdialenosť od Slnka (mil. km)', key: 'distance', num: true },
  { label: 'Obežná doba (dni)', key: 'orbit', num: true },
  { label: 'Priemerná teplota (°C)', key: 'temp', num: true },
  { label: 'Počet mesiacov', key: 'moons', num: true }
]
</script>

<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th></th>
          <th v-for="o in objects" :key="o.id">
            {{ o.name }}
            <button class="x" type="button" :aria-label="`Odstrániť ${o.name}`" @click="emit('remove', o.id)">✕</button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.key">
          <th>{{ r.label }}</th>
          <td v-for="o in objects" :key="o.id">{{ r.num ? o[r.key].toLocaleString('sk-SK') : o[r.key] }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
