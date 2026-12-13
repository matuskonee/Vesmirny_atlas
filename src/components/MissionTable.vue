<script setup>
defineProps({ missions: { type: Array, required: true } })
</script>

<template>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Misia</th><th>Agentúra</th><th>Rok</th><th>Cieľ</th><th>Stav</th></tr></thead>
      <tbody>
        <tr v-for="m in missions" :key="m.id">
          <td><strong>{{ m.name }}</strong></td>
          <td>{{ m.agency }}</td>
          <td>{{ m.year }}</td>
          <td>{{ m.target }}</td>
          <td><span class="pill" :class="m.status.replace('á', 'a')">{{ m.status }}</span></td>
        </tr>
        <tr v-if="!missions.length"><td colspan="5" class="muted">Žiadne misie.</td></tr>
      </tbody>
    </table>
  </div>
</template>
