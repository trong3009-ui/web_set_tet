
<script setup lang="ts">
import { Gift, Search, Phone, ShoppingBag} from 'lucide-vue-next'
</script>

<template>
  <header class="header">
    <!-- Logo -->
    <div class="header-logo">
      <Gift :size="30" :stroke-width="1.8" />

      <div class="logo-content">
        <span class="logo-name">Thanh Mai</span>
        <span class="logo-slogan">Trao gửi trọn yêu thương</span>
      </div>
    </div>

    <!-- Search -->
    <div class="header-search">
      <input
        type="text"
        placeholder="Tìm kiếm sản phẩm..."
      />

      <button class="search-button">
        <Search :size="19" />
      </button>
    </div>

    <!-- Hotline -->
    <a href="tel:0975373867" class="header-hotline">
      <Phone :size="19" fill="currentColor" />
      <span>0975 373 867</span>
    </a>

    <!-- Cart -->
    <button class="header-cart">
      <ShoppingBag :size="24" :stroke-width="1.8" />
    </button>
  </header>
</template>

<style scoped>
  @import '../../css/layouts/Theheader.css';
</style>
