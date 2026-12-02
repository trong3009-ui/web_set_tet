<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useMixBasket } from '../../js/useMixBasket.js'
import { hasBothPoses } from '../../js/mixData.js'

const emit = defineEmits(['notice'])
const { state, basket, productById, fits, moveItem, rotateItem, togglePose, removeItem } = useMixBasket()

const wrap = ref(null)
const scale = ref(8)
const drag = ref(null)
let ro

onMounted(() => {
  ro = new ResizeObserver(([e]) => {
    scale.value = Math.max(4, Math.min(e.contentRect.width / basket.value.w, 14))
  })
  ro.observe(wrap.value)
})
onBeforeUnmount(() => ro?.disconnect())

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

function pos(item) {
  const d = drag.value
  return d && d.id === item.id ? { x: d.x, y: d.y } : { x: item.x, y: item.y }
}

function down(e, item) {
  if (e.target.closest('[data-act]')) return
  e.currentTarget.setPointerCapture(e.pointerId)
  drag.value = { id: item.id, sx: e.clientX, sy: e.clientY, ox: item.x, oy: item.y, x: item.x, y: item.y, ok: true }
}

function move(e, item) {
  const d = drag.value
  if (!d || d.id !== item.id) return
  const b = basket.value
  d.x = clamp(Math.round(d.ox + (e.clientX - d.sx) / scale.value), 0, b.w - item.w)
  d.y = clamp(Math.round(d.oy + (e.clientY - d.sy) / scale.value), 0, b.h - item.h)
  d.ok = fits(d.x, d.y, item.w, item.h, item.id)
}

function up(e, item) {
  const d = drag.value
  if (!d || d.id !== item.id) return
  if (d.ok) moveItem(item.id, d.x, d.y)
  else emit('notice', 'Vị trí này bị trùng với món khác.')
  drag.value = null
}

function rotate(item) {
  if (!rotateItem(item.id)) emit('notice', 'Không đủ chỗ để xoay món này.')
}

function swapPose(item) {
  const r = togglePose(item.id)
  if (!r.ok) emit('notice', r.reason)
  else if (r.info) emit('notice', r.info)
}

const over = (item) => Math.max(0, item.z - basket.value.depth)
</script>

<template>
  <div ref="wrap" class="wrap">
    <div
      class="box"
      :style="{
        width: basket.w * scale + 'px',
        height: basket.h * scale + 'px',
        '--cell': 5 * scale + 'px',
        backgroundImage: basket.innerImg ? `url(${basket.innerImg})` : 'none',
      }"
    >
      <div
        v-for="item in state.items"
        :key="item.id"
        class="item"
        :class="[`cat-${productById(item.pid).cat}`, { bad: drag && drag.id === item.id && !drag.ok, stand: item.pose === 'dung', out: over(item) > 0 }]"
        :style="{
          left: pos(item).x * scale + 'px',
          top: pos(item).y * scale + 'px',
          width: item.w * scale + 'px',
          height: item.h * scale + 'px',
        }"
        @pointerdown="down($event, item)"
        @pointermove="move($event, item)"
        @pointerup="up($event, item)"
        @pointercancel="drag = null"
      >
        <img v-if="productById(item.pid).topImg" :src="productById(item.pid).topImg" :alt="productById(item.pid).name" draggable="false" />
        <span v-else class="label">{{ productById(item.pid).name }}</span>
        <span v-if="hasBothPoses(productById(item.pid))" class="tag">{{ item.pose === 'dung' ? 'Đứng' : 'Nằm' }}</span>
        <span v-if="over(item) > 0" class="up">↑{{ over(item) }}cm</span>

        <button data-act class="btn rm" aria-label="Bỏ ra" @click.stop="removeItem(item.id)">×</button>
        <button
          v-if="hasBothPoses(productById(item.pid))"
          data-act class="btn ps" :aria-label="item.pose === 'dung' ? 'Chuyển sang nằm' : 'Chuyển sang đứng'"
          @click.stop="swapPose(item)"
        >⇅</button>
        <button data-act class="btn rt" aria-label="Xoay 90 độ" @click.stop="rotate(item)">↻</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrap { width: 100%; }
.box {
  position: relative;
  margin: 0 auto;
  border: 2px solid #8a6a5a;
  border-radius: 6px;
  background-color: #fbf6ee;
  background-size: cover;
  touch-action: none;
}
.box::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(#0000001a 1px, transparent 1px), linear-gradient(90deg, #0000001a 1px, transparent 1px);
  background-size: var(--cell) var(--cell);
}
.item {
  position: absolute;
  box-sizing: border-box;
  border: 1px solid #00000055;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  user-select: none;
  overflow: hidden;
  background: #e8d9c8;
}
.item.stand { border: 2px solid #00000088; }
.item.out { box-shadow: 0 0 0 2px #c0143c inset; }
.item img { width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
.label { font-size: 11px; line-height: 1.1; text-align: center; padding: 2px; color: #2a1a14; pointer-events: none; }
.tag { position: absolute; left: 2px; bottom: 2px; font-size: 9px; background: #ffffffcc; border-radius: 3px; padding: 0 3px; pointer-events: none; }
.up { position: absolute; left: 50%; top: 2px; transform: translateX(-50%); font-size: 9px; font-weight: 700; color: #fff; background: #c0143c; border-radius: 3px; padding: 0 3px; pointer-events: none; white-space: nowrap; }
.bad { outline: 2px solid #c0143c; }
.cat-ruou { background: #f6d5d9; }
.cat-tra-ca-phe { background: #d8ecd4; }
.cat-banh { background: #f7e4b8; }
.cat-keo { background: #e6d6f2; }
.cat-hat { background: #f2d9bd; }
.btn {
  position: absolute;
  border: 0;
  background: #ffffffcc;
  font-size: 11px;
  line-height: 1;
  padding: 3px 4px;
  cursor: pointer;
  border-radius: 3px;
}
.rm { top: 1px; right: 1px; }
.ps { top: 1px; left: 1px; }
.rt { bottom: 1px; right: 1px; }
</style>
