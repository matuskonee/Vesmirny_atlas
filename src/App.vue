<script setup>
import NavBar from './components/NavBar.vue'
</script>

<template>
  <NavBar />
  <main class="container">
    <RouterView />
  </main>
  <footer class="footer">Vesmírny atlas · Vue 3 + Pinia + Vue Router · Fotografie: NASA / Wikimedia Commons</footer>
</template>
