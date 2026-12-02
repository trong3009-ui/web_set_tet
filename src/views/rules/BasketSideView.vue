<script setup>
import { computed } from 'vue'
import { useMixBasket } from '../../js/useMixBasket.js'

const { state, basket, productById, tallest } = useMixBasket()

const total = computed(() => Math.max(basket.value.depth, tallest.value) + 3)
const sorted = computed(() => [...state.items].sort((a, b) => a.y - b.y))
</script>

<template>
  <svg :viewBox="`0 0 ${basket.w} ${total}`" class="side" role="img" aria-label="Nhìn từ bên: phần quà nhô ra khỏi miệng giỏ">
    <rect
      v-for="o in sorted"
      :key="o.id"
      :x="o.x"
      :y="total - o.z"
      :width="o.w"
      :height="o.z"
      rx="0.6"
      :class="`cat-${productById(o.pid).cat}`"
      class="it"
    />
    <rect class="wall" x="0" :y="total - basket.depth" :width="basket.w" :height="basket.depth" />
    <line class="rim" x1="0" :x2="basket.w" :y1="total - basket.depth" :y2="total - basket.depth" />
  </svg>
</template>

<style scoped>
.side { width: 100%; height: auto; display: block; }
.it { stroke: #00000066; stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.92; }
.wall { fill: #8a6a5a; fill-opacity: 0.38; stroke: #8a6a5a; stroke-width: 2; vector-effect: non-scaling-stroke; }
.rim { stroke: #8a6a5a; stroke-width: 2; stroke-dasharray: 4 3; vector-effect: non-scaling-stroke; }
.cat-ruou { fill: #f0a7b1; }
.cat-tra-ca-phe { fill: #a9d6a1; }
.cat-banh { fill: #f2cf86; }
.cat-keo { fill: #cdb0e6; }
.cat-hat { fill: #e6b98a; }
</style>