
<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

import { Wine, Coffee, CakeSlice, Candy, Nut, Gift, ArrowRight } from 'lucide-vue-next'

const activeItem = ref('wine')

const navItems = [
  {
    id: 'wine',
    title: 'Rượu',
    link: '/wine',
    icon: Wine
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

const setActive = (id: string) => {
  activeItem.value = id
}
</script>

<template>
  <aside class="sidebar">
    <!-- Danh mục -->
    <nav class="sidebar-menu">
      <RouterLink
        v-for="item in navItems"
        :key="item.id"
        :to="item.link"
        class="nav-item"
        :class="{ active: activeItem === item.id }"
        @click="setActive(item.id)"
      >
        <component
          :is="item.icon"
          :size="19"
          :stroke-width="2"
          class="nav-icon"
        />

        <span class="nav-text">
          {{ item.title }}
        </span>
      </RouterLink>
    </nav>

    <!-- Tự mix giỏ quà -->
    <RouterLink to="/mix" class="mix-button">
      <Gift :size="24" :stroke-width="2" />

      <span>
        Tự mix<br />
        giỏ quà
      </span>

      <ArrowRight :size="17" />
    </RouterLink>
  </aside>
</template>

<style scoped>
@import '../../css/layouts/TheSidebar.css';
</style>
