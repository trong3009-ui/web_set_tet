
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import {
  BottleWine,
  Coffee,
  CakeSlice,
  Candy,
  Nut,
  Gift,
  ArrowRight
} from 'lucide-vue-next'

const route = useRoute()

const navItems = [
  {
    id: 'wine',
    title: 'Rượu',
    link: '/wine',
    icon: BottleWine
  },
  {
    id: 'coffee',
    title: 'Trà & cà phê',
    link: '/coffee',
    icon: Coffee
  },
  {
    id: 'cake',
    title: 'Bánh',
    link: '/cake',
    icon: CakeSlice
  },
  {
    id: 'candy',
    title: 'Kẹo',
    link: '/candy',
    icon: Candy
  },
  {
    id: 'nuts',
    title: 'Hạt & quả sấy',
    link: '/nuts',
    icon: Nut
  },
  {
    id: 'gift',
    title: 'Giỏ quà mẫu',
    link: '/gift',
    icon: Gift
  },
  {
    id: 'empty',
    title: 'Giỏ trống',
    link: '/empty',
    icon: Gift
  }
]

const activeItem = computed(() => {
  return route.path.split('/')[1]
})
</script>

<template>
  <aside class="sidebar">

    <nav class="sidebar-menu">

      <RouterLink
        v-for="item in navItems"
        :key="item.id"
        :to="item.link"
        class="nav-item"
        :class="{ active: activeItem === item.id }"
      >
        <component
          :is="item.icon"
          :size="32"
          :stroke-width="2"
          :color="activeItem === item.id ? '#fff' : '#c95353'"
          class="nav-icon"
        />

        <span class="nav-text">
          {{ item.title }}
        </span>
      </RouterLink>

    </nav>

    <RouterLink to="/mix" class="mix-button">
      <Gift :size="24" :stroke-width="2" color="#fff" />
      <span class="mix-button-text">Tự mix giỏ quà</span>

      <ArrowRight :size="17" />
    </RouterLink> 
  </aside>
</template>

<style scoped>
@import '../../css/layouts/TheSidebar.css';
</style>
