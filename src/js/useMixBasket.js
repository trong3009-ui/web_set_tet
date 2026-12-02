import { reactive, computed } from 'vue'
import { BASKETS, PRODUCTS, DISCOUNT_TIERS, defaultPose } from './mixData.js'

const state = reactive({ basketId: BASKETS[0].id, items: [], qty: 1, nextId: 1 })

const productById = (id) => PRODUCTS.find((p) => p.id === id)
const basket = computed(() => BASKETS.find((b) => b.id === state.basketId))

function fits(x, y, w, h, ignoreId = 0) {
  const b = basket.value
  if (x < 0 || y < 0 || x + w > b.w || y + h > b.h) return false
  return state.items.every(
    (o) => o.id === ignoreId || x >= o.x + o.w || x + w <= o.x || y >= o.y + o.h || y + h <= o.y
  )
}

function findSpot(w, h, ignoreId = 0) {
  const b = basket.value
  for (const [ww, hh] of [[w, h], [h, w]]) {
    for (let y = 0; y <= b.h - hh; y++) {
      for (let x = 0; x <= b.w - ww; x++) {
        if (fits(x, y, ww, hh, ignoreId)) return { x, y, w: ww, h: hh }
      }
    }
  }
  return null
}

function checkHeight(p, pose) {
  const b = basket.value
  const over = pose.z - b.depth
  if (over <= 0) return { ok: true, over: 0 }
  if (b.lid) {
    return { ok: false, reason: `${p.name} cao ${pose.z} cm, vượt độ sâu hộp có nắp (${b.depth} cm). Hãy chọn tư thế nằm hoặc món khác.` }
  }
  if (over > b.maxProtrude) {
    return { ok: false, reason: `${p.name} sẽ nhô ${over} cm khỏi miệng giỏ, quá giới hạn ${b.maxProtrude} cm.` }
  }
  return { ok: true, over }
}

function addProduct(p, poseKey) {
  const key = p.poses[poseKey] ? poseKey : defaultPose(p)
  const pose = p.poses[key]
  const hc = checkHeight(p, pose)
  if (!hc.ok) return hc
  const spot = findSpot(pose.w, pose.h)
  if (!spot) return { ok: false, reason: `Hết chỗ cho ${p.name}. Bỏ bớt một món hoặc chọn món nhỏ hơn.` }
  state.items.push({ id: state.nextId++, pid: p.id, pose: key, z: pose.z, ...spot })
  return { ok: true, info: hc.over ? `${p.name} nhô ${hc.over} cm khỏi miệng giỏ.` : '' }
}

function togglePose(id) {
  const o = state.items.find((i) => i.id === id)
  if (!o) return { ok: false, reason: '' }
  const p = productById(o.pid)
  if (!(p.poses.nam && p.poses.dung)) return { ok: false, reason: 'Món này chỉ có một tư thế.' }
  const next = o.pose === 'nam' ? 'dung' : 'nam'
  const pose = p.poses[next]
  const hc = checkHeight(p, pose)
  if (!hc.ok) return hc
  const spot = fits(o.x, o.y, pose.w, pose.h, o.id)
    ? { x: o.x, y: o.y, w: pose.w, h: pose.h }
    : findSpot(pose.w, pose.h, o.id)
  if (!spot) return { ok: false, reason: 'Không đủ chỗ để đổi tư thế.' }
  Object.assign(o, spot, { pose: next, z: pose.z })
  return { ok: true, info: hc.over ? `${p.name} nhô ${hc.over} cm khỏi miệng giỏ.` : '' }
}

function removeItem(id) {
  state.items = state.items.filter((o) => o.id !== id)
}

function moveItem(id, x, y) {
  const o = state.items.find((i) => i.id === id)
  if (!o || !fits(x, y, o.w, o.h, id)) return false
  o.x = x
  o.y = y
  return true
}

function rotateItem(id) {
  const o = state.items.find((i) => i.id === id)
  if (!o || !fits(o.x, o.y, o.h, o.w, id)) return false
  ;[o.w, o.h] = [o.h, o.w]
  return true
}

function clearItems() {
  state.items = []
}

function setBasket(id) {
  state.basketId = id
  state.items = []
}

function setQty(n) {
  state.qty = Math.max(1, Math.min(999, Math.floor(n) || 1))
}

const fillPercent = computed(() => {
  const b = basket.value
  const area = state.items.reduce((s, o) => s + o.w * o.h, 0)
  return Math.round((area / (b.w * b.h)) * 100)
})

const tallest = computed(() => state.items.reduce((m, o) => Math.max(m, o.z), 0))
const protrusion = computed(() => Math.max(0, tallest.value - basket.value.depth))

const countByCat = computed(() => {
  const m = {}
  state.items.forEach((o) => {
    const c = productById(o.pid).cat
    m[c] = (m[c] || 0) + 1
  })
  return m
})

// Đổi dòng này thành tổng số sản phẩm lẻ nếu chiết khấu tính theo sản phẩm.
const discountBase = computed(() => state.qty)
const discountPct = computed(
  () => [...DISCOUNT_TIERS].reverse().find((t) => discountBase.value >= t.min)?.pct ?? 0
)
const nextTier = computed(() => DISCOUNT_TIERS.find((t) => t.min > discountBase.value) || null)

const pricePerBasket = computed(
  () => basket.value.price + state.items.reduce((s, o) => s + productById(o.pid).price, 0)
)
const subtotal = computed(() => pricePerBasket.value * state.qty)
const total = computed(() => Math.round(subtotal.value * (1 - discountPct.value / 100)))

function buildPayload(contact) {
  return {
    time: new Date().toISOString(),
    name: contact.name,
    phone: contact.phone,
    note: contact.note,
    basket: basket.value.id,
    qty: state.qty,
    discountPct: discountPct.value,
    estimatedTotal: total.value,
    tallestCm: tallest.value,
    protrudeCm: protrusion.value,
    items: state.items.map((o) => ({ pid: o.pid, pose: o.pose, x: o.x, y: o.y, w: o.w, h: o.h, z: o.z })),
  }
}

export function useMixBasket() {
  return {
    state, basket, productById, fits, addProduct, togglePose, removeItem, moveItem, rotateItem,
    clearItems, setBasket, setQty, fillPercent, tallest, protrusion, countByCat,
    discountPct, nextTier, pricePerBasket, subtotal, total, buildPayload,
  }
}

export const fmtVnd = (n) => Math.round(n).toLocaleString('vi-VN') + ' đ'