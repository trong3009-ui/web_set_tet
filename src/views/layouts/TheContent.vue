<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import ProductCatalog from '../rules/ProductCatalog.vue'
import ProductSlider from '../rules/ProductSlider.vue'
import mixPage from '../web/MixGift.vue'
import { catalogData } from '../../js/catalogData.js'
import { giftSlides } from '../../js/slideData.js'

const route = useRoute()
const isMix = computed(() => route.path.startsWith('/mix'))

const currentCategory = computed(() => {
  if(isMix.value) return null
  const category = route.path.split('/')[1]
  return catalogData[category] || null
})

function handleAddToCart(product) {
  console.log('Thêm vào giỏ hàng:', product)
}
</script>

<template>
  <div class="content-container" :class="{ 'mix-mode': isMix }">
    <mixPage v-if="isMix" />
    <template v-else>
      <div class="catalog-area">
      <ProductCatalog
        v-if="currentCategory"
        :key="route.path"
        :title="currentCategory.title"
        :filters="currentCategory.filters"
        :products="currentCategory.products"
        @add-to-cart="handleAddToCart"
      />
    </div>
    </template>

    <aside class="slider-area">
      <ProductSlider :products="giftSlides" />
    </aside>
  </div>
</template>

<style scoped>
.content-container {
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
  height: 100%;
  gap: 16px;
  padding: 15px;
  box-sizing: border-box;
  overflow: hidden;
}

.catalog-area {
  flex: 1;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.slider-area {
  width: 600px;
  flex: 0 0 600px;
  min-height: 0;
  overflow: hidden;
}

@media (max-width: 1100px) {
  .slider-area {
    width: 360px;
    flex-basis: 360px;
  }
}

@media (max-width: 768px) {
  .content-container {
    flex-direction: column;
    overflow-y: auto;
  }

  .catalog-area {
    min-height: 500px;
  }

  .slider-area {
    width: 100%;
    flex: 0 0 auto;
  }
}
.content-container.is-mix {
  display: block;
  overflow-y: auto;
}
</style>