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

.app-layout {
  width: 100%;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
}

.main-layout {
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

/* Mobile */
@media screen and (max-width: 768px) {
  .main-layout {
    flex-direction: column;
  }
}

</style>
