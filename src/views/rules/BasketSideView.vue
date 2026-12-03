<script setup>
import { computed } from 'vue'
import { useMixBasket } from '../../js/useMixBasket.js'
import { FOAM } from '../../js/mixData.js'

const { state, basket, productById, tallest } = useMixBasket()

const total = computed(() => Math.max(basket.value.depth, tallest.value) + 3)

const items = computed(() =>
  [...state.items]
    .sort((a, b) => a.y - b.y)
    .map((o) => {
      const cat = productById(o.pid).cat
      if (!o.tilt) {
        return { id: o.id, cat, foam: null, rect: { x: o.x, y: total.value - o.z, width: o.w, height: o.z } }
      }
      // món nghiêng: vẽ thân gốc (w × z của tư thế đứng) rồi xoay quanh tâm
      const b = productById(o.pid).poses.dung
      const cx = o.x + o.w / 2
      const cy = total.value - (FOAM.rise + (o.z - FOAM.rise) / 2)
      const lean = o.tilt * Math.cos((o.angle * Math.PI) / 180)
      return {
        id: o.id,
        cat,
        foam: { cx, cy: total.value - FOAM.rise / 2, rx: o.w / 2, ry: FOAM.rise / 2 },
        rect: { x: cx - b.w / 2, y: cy - b.z / 2, width: b.w, height: b.z, transform: `rotate(${lean} ${cx} ${cy})` },
      }
    })
)
</script>

<template>
  <svg :viewBox="`0 0 ${basket.w} ${total}`" class="side" role="img" aria-label="Nhìn từ bên: phần quà nhô ra khỏi miệng giỏ">
    <g v-for="it in items" :key="it.id">
      <ellipse v-if="it.foam" class="foam" :cx="it.foam.cx" :cy="it.foam.cy" :rx="it.foam.rx" :ry="it.foam.ry" />
      <rect v-bind="it.rect" rx="0.6" :class="`cat-${it.cat}`" class="it" />
    </g>
    <rect class="wall" x="0" :y="total - basket.depth" :width="basket.w" :height="basket.depth" />
    <line class="rim" x1="0" :x2="basket.w" :y1="total - basket.depth" :y2="total - basket.depth" />
  </svg>
</template>

<style scoped>
.side { width: 100%; height: auto; display: block; }
.it { stroke: #00000066; stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.92; }
.foam { fill: #f4efe6; stroke: #cfc6b8; stroke-width: 1; vector-effect: non-scaling-stroke; }
.wall { fill: #8a6a5a; fill-opacity: 0.38; stroke: #8a6a5a; stroke-width: 2; vector-effect: non-scaling-stroke; }
.rim { stroke: #8a6a5a; stroke-width: 2; stroke-dasharray: 4 3; vector-effect: non-scaling-stroke; }
.cat-ruou { fill: #f0a7b1; }
.cat-tra-ca-phe { fill: #a9d6a1; }
.cat-banh { fill: #f2cf86; }
.cat-keo { fill: #cdb0e6; }
.cat-hat { fill: #e6b98a; }
</style>