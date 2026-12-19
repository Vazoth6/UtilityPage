<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <NavBar />
  <main class="mx-auto max-w-6xl px-4 py-8">
    <RouterView />
  </main>
</template>