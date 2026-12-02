<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps({
  products: {
    type: Array,
    default: () => []
  }
})

const currentIndex = ref(0)
let timer = null

function nextSlide() {
  if (!props.products.length) return

  currentIndex.value =
    (currentIndex.value + 1) % props.products.length
}

function prevSlide() {
  if (!props.products.length) return

  currentIndex.value =
    (currentIndex.value - 1 + props.products.length)
    % props.products.length
}

function startAutoSlide() {
  stopAutoSlide()

  timer = setInterval(() => {
    nextSlide()
  }, 3000)
}

function stopAutoSlide() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

watch(() => props.products, () => {
  currentIndex.value = 0
  startAutoSlide()
})

onMounted(startAutoSlide)
onUnmounted(stopAutoSlide)
</script>

<template>
  <div
    class="product-slider"
    @mouseenter="stopAutoSlide"
    @mouseleave="startAutoSlide"
  >
    <div
      v-if="products.length"
      class="slide"
    >
      <img
        :src="products[currentIndex].image"
        :alt="products[currentIndex].name"
      />

      <div class="slide-info">
        <h3>{{ products[currentIndex].name }}</h3>
        <p>{{ products[currentIndex].description }}</p>

        <p>
          {{ products[currentIndex].price?.toLocaleString('vi-VN') }}
          đ
        </p>
      </div>

      <button class="prev" @click="prevSlide">‹</button>
      <button class="next" @click="nextSlide">›</button>

      <div class="slide-dots">
        <button
          v-for="(product, index) in products"
          :key="product.id"
          :class="{ active: index === currentIndex }"
          @click="currentIndex = index"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
@import '../../css/rules/ProductSlider.css';
</style>