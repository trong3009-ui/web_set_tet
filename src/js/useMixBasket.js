import { reactive, computed } from 'vue'
import { BASKETS, PRODUCTS, DISCOUNT_TIERS, FOAM, defaultPose } from './mixData.js'
import { TILTS } from './mixData.js'

const MIN_INSIDE = 0.5
const DIAG_ANGLES = [45, 135, 30, 150, 60, 120]
const EPS = 1e-4

const state = reactive({ basketId: BASKETS[0].id, items: [], qty: 1, nextId: 1 })

const productById = (id) => PRODUCTS.find((p) => p.id === id)
const basket = computed(() => BASKETS.find((b) => b.id === state.basketId))

const rad = (d) => (d * Math.PI) / 180
const r2 = (v) => Math.round(v * 100) / 100

// Hình dạng gốc (chưa xoay) của món: fw × fh nhìn từ trên, z là chiều cao.
function shapeOf(p, poseKey, tilt = 0) {
  const b = p.poses[poseKey]
  if (!tilt || poseKey !== 'dung') return { fw: b.w, fh: b.h, z: b.z, tilt: 0 }
  const t = rad(tilt)
  return {
    fw: r2(b.z * Math.sin(t) + b.w * Math.cos(t)),
    fh: b.h,
    z: r2(b.z * Math.cos(t) + b.w * Math.sin(t) + FOAM.rise),
    tilt,
  }
}

// Hộp bao (w × h) của hình chữ nhật fw × fh sau khi xoay `angle` độ.
function bboxOf(fw, fh, angle) {
  const c = Math.abs(Math.cos(rad(angle)))
  const s = Math.abs(Math.sin(rad(angle)))
  return { w: r2(fw * c + fh * s), h: r2(fw * s + fh * c) }
}

// 4 đỉnh của hình chữ nhật xoay, đặt sao cho hộp bao có góc trên-trái tại (x, y).
function polyOf(x, y, fw, fh, angle) {
  const { w, h } = bboxOf(fw, fh, angle)
  const cx = x + w / 2
  const cy = y + h / 2
  const c = Math.cos(rad(angle))
  const s = Math.sin(rad(angle))
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => {
    const px = (i * fw) / 2
    const py = (j * fh) / 2
    return [cx + px * c - py * s, cy + px * s + py * c]
  })
}

// Hai hình chữ nhật xoay có chồng lên nhau không (thuật toán trục phân tách).
function overlap(A, B) {
  for (const P of [A, B]) {
    for (let i = 0; i < 4; i++) {
      const [x1, y1] = P[i]
      const [x2, y2] = P[(i + 1) % 4]
      const ax = y1 - y2
      const ay = x2 - x1
      let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity
      for (const [x, y] of A) { const d = x * ax + y * ay; a0 = Math.min(a0, d); a1 = Math.max(a1, d) }
      for (const [x, y] of B) { const d = x * ax + y * ay; b0 = Math.min(b0, d); b1 = Math.max(b1, d) }
      if (a1 <= b0 + EPS || b1 <= a0 + EPS) return false
    }
  }
  return true
}

// shape (tùy chọn) = { fw, fh, angle } của món cần kiểm tra; bỏ trống thì coi là hình chữ nhật w × h không xoay.
function fits(x, y, w, h, ignoreId = 0, shape = null) {
  const b = basket.value
  if (x < -EPS || y < -EPS || x + w > b.w + EPS || y + h > b.h + EPS) return false
  const cand = polyOf(x, y, shape?.fw ?? w, shape?.fh ?? h, shape?.angle ?? 0)
  return state.items.every(
    (o) => o.id === ignoreId || !overlap(cand, polyOf(o.x, o.y, o.fw, o.fh, o.angle))
  )
}

function findSpot(fw, fh, ignoreId = 0, angles = [0, 90]) {
  const b = basket.value
  for (const angle of angles) {
    const { w, h } = bboxOf(fw, fh, angle)
    for (let y = 0; y <= b.h - h + EPS; y++) {
      for (let x = 0; x <= b.w - w + EPS; x++) {
        if (fits(x, y, w, h, ignoreId, { fw, fh, angle })) return { x, y, w, h, angle }
      }
    }
  }
  return null
}

function checkHeight(p, sh) {
  const b = basket.value
  const over = sh.z - b.depth
  if (over <= 0) return { ok: true, over: 0 }
  if (b.lid) {
    return { ok: false, reason: `${p.name} cao ${sh.z} cm, vượt độ sâu hộp có nắp (${b.depth} cm). Hãy chọn tư thế nằm, nghiêng thêm hoặc chọn món khác.` }
  }
  const limit = Math.min(b.maxProtrude, Math.floor(sh.z * (1 - MIN_INSIDE)))
  if (over > limit) {
    return { ok: false, reason: `${p.name} sẽ nhô ${over} cm khỏi miệng giỏ, quá giới hạn ${limit} cm để đứng vững.` }
  }
  return { ok: true, over }
}

function fitTilt(p) {
  const b = basket.value
  return TILTS.find((t) => shapeOf(p, 'dung', t).z <= b.depth) ?? null
}

// opts: { diagonal: bool, tilt: độ }
function addProduct(p, poseKey, opts = {}) {
  const b = basket.value
  const key = p.poses[poseKey] ? poseKey : defaultPose(p)
  let tilt = key === 'dung' && b.foam ? opts.tilt || 0 : 0
  let sh = shapeOf(p, key, tilt)
  let hc = checkHeight(p, sh)

  if (!hc.ok && b.lid && key === 'dung') {
    const t = b.foam ? fitTilt(p) : null
    hc = {
      ok: false,
      reason: t
        ? `${p.name} cao ${sh.z} cm, vượt độ sâu hộp có nắp (${b.depth} cm). Chọn nghiêng ${t}° bằng xốp hoặc đặt nằm.`
        : `${p.name} cao ${sh.z} cm, vượt độ sâu hộp có nắp (${b.depth} cm). Món này chỉ đặt nằm được.`,
    }
  }
  if (!hc.ok) return hc

  const wantDiag = !!opts.diagonal && key === 'nam'
  let spot = wantDiag ? null : findSpot(sh.fw, sh.fh)
  if (!spot) spot = findSpot(sh.fw, sh.fh, 0, DIAG_ANGLES) // không vừa thẳng thì thử chéo
  if (!spot) {
    return { ok: false, reason: `Hết chỗ cho ${p.name}${wantDiag ? ' (kể cả đặt chéo)' : ''}. Bỏ bớt một món hoặc chọn món nhỏ hơn.` }
  }

  state.items.push({
    id: state.nextId++, pid: p.id, pose: key, tilt, foam: tilt > 0,
    fw: sh.fw, fh: sh.fh, z: sh.z, ...spot,
  })

  const notes = []
  if (hc.over) notes.push(`${p.name} nhô ${hc.over} cm khỏi miệng giỏ.`)
  if (spot.angle % 90) notes.push(`${p.name} được đặt chéo.`)
  if (tilt) notes.push(`Đã thêm xốp vòng cung nghiêng ${tilt}° (+${fmtVnd(FOAM.price)}).`)
  return { ok: true, info: notes.join(' ') }
}

// Gán hình dạng mới cho món đã có: giữ vị trí nếu vừa, không thì tìm chỗ khác.
function reshape(o, sh, pose) {
  const { w, h } = bboxOf(sh.fw, sh.fh, o.angle)
  const spot = fits(o.x, o.y, w, h, o.id, { fw: sh.fw, fh: sh.fh, angle: o.angle })
    ? { x: o.x, y: o.y, w, h, angle: o.angle }
    : findSpot(sh.fw, sh.fh, o.id, [o.angle, 0, 90, ...DIAG_ANGLES])
  if (!spot) return false
  Object.assign(o, spot, { fw: sh.fw, fh: sh.fh, z: sh.z, pose, tilt: sh.tilt, foam: sh.tilt > 0 })
  return true
}

function togglePose(id) {
  const o = state.items.find((i) => i.id === id)
  if (!o) return { ok: false, reason: '' }
  const p = productById(o.pid)
  if (!(p.poses.nam && p.poses.dung)) return { ok: false, reason: 'Món này chỉ có một tư thế.' }
  const next = o.pose === 'nam' ? 'dung' : 'nam'
  const sh = shapeOf(p, next, 0) // đổi tư thế thì bỏ xốp nghiêng
  const hc = checkHeight(p, sh)
  if (!hc.ok) return hc
  if (!reshape(o, sh, next)) return { ok: false, reason: 'Không đủ chỗ để đổi tư thế.' }
  return { ok: true, info: hc.over ? `${p.name} nhô ${hc.over} cm khỏi miệng giỏ.` : '' }
}

// Đặt / bỏ xốp nghiêng cho món đang đứng. tilt = 0 để bỏ.
function setTilt(id, tilt) {
  const o = state.items.find((i) => i.id === id)
  if (!o) return { ok: false, reason: '' }
  if (o.pose !== 'dung') return { ok: false, reason: 'Chỉ món đặt đứng mới nghiêng được.' }
  const p = productById(o.pid)
  const sh = shapeOf(p, 'dung', tilt)
  const hc = checkHeight(p, sh)
  if (!hc.ok) return hc
  if (!reshape(o, sh, 'dung')) return { ok: false, reason: 'Không đủ chỗ để nghiêng.' }
  return { ok: true, info: tilt ? `Đã thêm xốp vòng cung (+${fmtVnd(FOAM.price)}).` : '' }
}

function removeItem(id) {
  state.items = state.items.filter((o) => o.id !== id)
}

function moveItem(id, x, y) {
  const o = state.items.find((i) => i.id === id)
  if (!o || !fits(x, y, o.w, o.h, id, { fw: o.fw, fh: o.fh, angle: o.angle })) return false
  o.x = x
  o.y = y
  return true
}

// Đặt góc xoay tuyệt đối (độ). Giữ nguyên tâm nếu vừa, không thì tìm chỗ khác.
function setAngle(id, deg) {
  const o = state.items.find((i) => i.id === id)
  if (!o) return false
  const b = basket.value
  const angle = ((deg % 360) + 360) % 360
  const { w, h } = bboxOf(o.fw, o.fh, angle)
  const x = Math.min(Math.max(0, Math.round(o.x + o.w / 2 - w / 2)), b.w - w)
  const y = Math.min(Math.max(0, Math.round(o.y + o.h / 2 - h / 2)), b.h - h)
  const shape = { fw: o.fw, fh: o.fh, angle }
  const spot = fits(x, y, w, h, id, shape) ? { x, y, w, h, angle } : findSpot(o.fw, o.fh, id, [angle])
  if (!spot) return false
  Object.assign(o, spot)
  return true
}

// step = 90 (nút xoay hiện tại), hoặc 45 để xoay chéo.
function rotateItem(id, step = 90) {
  const o = state.items.find((i) => i.id === id)
  return o ? setAngle(id, o.angle + step) : false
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
  const area = state.items.reduce((s, o) => s + o.fw * o.fh, 0)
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
  () =>
    basket.value.price +
    state.items.reduce((s, o) => s + productById(o.pid).price + (o.foam ? FOAM.price : 0), 0)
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
    items: state.items.map((o) => ({
      pid: o.pid, pose: o.pose, angle: o.angle, tilt: o.tilt, foam: o.foam,
      x: o.x, y: o.y, w: o.w, h: o.h, z: o.z,
    })),
  }
}

export function useMixBasket() {
  return {
    state, basket, productById, fits, addProduct, togglePose, setTilt, removeItem, moveItem,
    rotateItem, setAngle, clearItems, setBasket, setQty, fillPercent, tallest, protrusion,
    countByCat, discountPct, nextTier, pricePerBasket, subtotal, total, buildPayload,
  }
}

export const fmtVnd = (n) => Math.round(n).toLocaleString('vi-VN') + ' đ'