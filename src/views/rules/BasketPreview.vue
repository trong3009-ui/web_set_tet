<script setup>
import { computed } from 'vue'
import { useMixBasket } from '../../js/useMixBasket.js'
import { FOAM } from '../../js/mixData.js'

const { state, basket, productById, tallest } = useMixBasket()

const S = 10 // px cho mỗi cm
const FRONT_RATIO = 0.45 // thành giỏ phía trước (bản vẽ tạm) che bao nhiêu % độ sâu

const W = computed(() => basket.value.w * S)
const H = computed(() => (Math.max(basket.value.depth, tallest.value) + 12) * S)
const rimY = computed(() => H.value - basket.value.depth * S)
const frontH = computed(() => basket.value.depth * S * FRONT_RATIO)

// món ở phía sau (y nhỏ) vẽ trước
const sorted = computed(() => [...state.items].sort((a, b) => a.y - b.y))

// món càng ở sau càng nhích lên một chút để tạo chiều sâu
const lift = (o) => (basket.value.h - (o.y + o.h)) * 0.12 * S

function layout(o) {
  const p = productById(o.pid)
  const side = p.sideImg?.[o.pose]
  const img = side || p.topImg
  const w = o.w * S
  const h = o.z * S
  const x = o.x * S
  const baseY = H.value - lift(o)
  const y = baseY - h
  const cx = x + w / 2
  const cy = y + h / 2

  let attrs
  let foam = null

  if (o.tilt) {
    // món đứng nghiêng: giữ kích thước ảnh gốc rồi xoay quanh tâm
    const b = p.poses.dung
    const iw = b.w * S
    const ih = b.z * S
    const tcy = baseY - (FOAM.rise + (o.z - FOAM.rise) / 2) * S
    const lean = o.tilt * Math.cos((o.angle * Math.PI) / 180)
    attrs = { x: cx - iw / 2, y: tcy - ih / 2, width: iw, height: ih, transform: `rotate(${lean} ${cx} ${tcy})` }
    foam = { cx, baseY, rx: w / 2, ry: FOAM.rise * S * 1.5 }
  } else {
    // chỉ có ảnh chụp thẳng (topImg) mà món đang nằm: xoay ngang
    const rotate = !side && o.pose === 'nam' && !!p.topImg
    attrs = rotate
      ? { x: cx - h / 2, y: cy - w / 2, width: h, height: w, transform: `rotate(-90 ${cx} ${cy})` }
      : { x, y, width: w, height: h }
  }

  return { img, rect: { x, y, width: w, height: h }, attrs, cat: p.cat, name: p.name, foam }
}

const items = computed(() => sorted.value.map((o) => ({ id: o.id, ...layout(o) })))

// hoa, lá, nơ trang trí (tùy chọn) khai báo trong BASKETS[].decor, đơn vị cm
const decor = computed(() => basket.value.decor || [])
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="pv" role="img" aria-label="Ảnh xem trước giỏ quà">
    <!-- lớp sau của giỏ -->
    <image v-if="basket.backImg" :href="basket.backImg" x="0" :y="rimY" :width="W" :height="basket.depth * S" />
    <rect v-else class="back" x="0" :y="rimY" :width="W" :height="basket.depth * S" />

    <!-- các món -->
    <g v-for="it in items" :key="it.id">
      <ellipse v-if="it.foam" class="foam" :cx="it.foam.cx" :cy="it.foam.baseY" :rx="it.foam.rx" :ry="it.foam.ry" />
      <image
        v-if="it.img"
        :href="it.img"
        v-bind="it.attrs"
        preserveAspectRatio="xMidYMax meet"
      />
      <rect v-else v-bind="it.rect" rx="3" :class="`cat-${it.cat}`" class="it" />
      <title>{{ it.name }}</title>
    </g>

    <!-- hoa trang trí phía sau/trên miệng giỏ -->
    <image
      v-for="(d, i) in decor" :key="i" :href="d.img"
      :x="d.x * S" :y="H - d.y * S - d.h * S" :width="d.w * S" :height="d.h * S"
    />

    <!-- lớp trước của giỏ (đè lên món) -->
    <image v-if="basket.frontImg" :href="basket.frontImg" x="0" :y="rimY" :width="W" :height="basket.depth * S" />
    <template v-else>
      <rect class="front" x="0" :y="H - frontH" :width="W" :height="frontH" />
      <line class="rim" x1="0" :x2="W" :y1="rimY" :y2="rimY" />
    </template>
  </svg>
</template>

<style scoped>
.pv { width: 100%; height: auto; display: block; background: #fbf5ec; border-radius: 8px; }
.back { fill: #8a6a5a; fill-opacity: 0.3; }
.front { fill: #b8143c; fill-opacity: 0.9; }
.rim { stroke: #8a6a5a; stroke-width: 2; stroke-dasharray: 8 6; }
.it { stroke: #00000066; stroke-width: 1; opacity: 0.92; }
.cat-ruou { fill: #f0a7b1; }
.cat-tra-ca-phe { fill: #a9d6a1; }
.cat-banh { fill: #f2cf86; }
.cat-keo { fill: #cdb0e6; }
.cat-hat { fill: #e6b98a; }
.foam { fill: #f4efe6; stroke: #cfc6b8; stroke-width: 1; }
</style>