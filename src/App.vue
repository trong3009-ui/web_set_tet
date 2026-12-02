<script setup>
import TheHeader from './views/layouts/TheHeader.vue'
import TheSidebar from './views/layouts/TheSidebar.vue'
import TheContent from './views/layouts/TheContent.vue'

</script>

<template>
  <div class="app-layout">
    <!-- Header -->
    <TheHeader />

    <!-- Main layout -->
    <div class="main-layout">
      <!-- Sidebar -->
      <TheSidebar />

      <!-- Content -->
      <TheContent />
    </div>
  </div>
</template>

<style scoped>
@import './css/main.css';
</style>
