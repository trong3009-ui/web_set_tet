  <script setup>
  import { ref, reactive, computed, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import BasketInterior from '../rules/BasketInterior.vue'
  import BasketSideView from '../rules/BasketSideView.vue'
  import BasketPreview from '../rules/BasketPreview.vue'
  import { useMixBasket, fmtVnd } from '../../js/useMixBasket.js'
  import { CATEGORIES, BASKETS, PRODUCTS, TILTS, FOAM, defaultPose, hasBothPoses } from '../../js/mixData.js'

  const route = useRoute()
  const router = useRouter()
  const {
    state, basket, addProduct, clearItems, setBasket, setQty, fillPercent, tallest, protrusion,
    countByCat, discountPct, nextTier, subtotal, total, buildPayload,
  } = useMixBasket()

  const tab = computed({
    get: () => (CATEGORIES.some((c) => c.id === route.query.tab) ? route.query.tab : CATEGORIES[0].id),
    set: (v) => router.replace({ query: { ...route.query, tab: v } }),
  })

  const q = ref('')
  const maker = ref('')
  watch(tab, () => { q.value = ''; maker.value = '' })

  const tabProducts = computed(() => PRODUCTS.filter((p) => p.cat === tab.value))
  const makers = computed(() => [...new Set(tabProducts.value.map((p) => p.maker))])
  const shown = computed(() =>
    tabProducts.value.filter(
      (p) => (!maker.value || p.maker === maker.value) && p.name.toLowerCase().includes(q.value.trim().toLowerCase())
    )
  )

  const poseChoice = reactive({})
  const poseKey = (p) => poseChoice[p.id] || defaultPose(p)
  const poseOf = (p) => p.poses[poseKey(p)]

  const msg = ref('')
  let timer
  function notice(text) {
    msg.value = text
    clearTimeout(timer)
    timer = setTimeout(() => (msg.value = ''), 4500)
  }

  const diag = reactive({})
  const tiltChoice = reactive({})

  function add(p) {
    const r = addProduct(p, poseKey(p), { diagonal: !!diag[p.id], tilt: tiltChoice[p.id] || 0 })
    if (!r.ok) notice(r.reason)
    else if (r.info) notice(r.info)
  }

  function pickBasket(b) {
    if (b.id === state.basketId) return
    if (state.items.length && !window.confirm('Đổi giỏ sẽ xóa các món đã xếp. Tiếp tục?')) return
    setBasket(b.id)
  }

  const name = ref('')
  const phone = ref('')
  const note = ref('')
  const trap = ref('')
  const sending = ref(false)
  const done = ref(false)
  const panel = ref(null)

  async function submit() {
    if (trap.value) return
    if (!state.items.length) return notice('Hãy thêm ít nhất một món vào giỏ.')
    if (!name.value.trim()) return notice('Vui lòng nhập họ tên.')
    if (!/^(0|\+84)\d{9,10}$/.test(phone.value.replace(/[\s.]/g, ''))) return notice('Số điện thoại chưa đúng.')
    sending.value = true
    try {
      await fetch(import.meta.env.VITE_QUOTE_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(buildPayload({ name: name.value.trim(), phone: phone.value.trim(), note: note.value.trim() })),
      })
      done.value = true
      clearItems()
    } catch {
      notice('Chưa gửi được. Vui lòng thử lại hoặc gọi hotline.')
    } finally {
      sending.value = false
    }
  }
  </script>

  <template>
    <section class="mix">
      <div class="baskets" role="radiogroup" aria-label="Chọn giỏ">
        <span class="lbl">1. Chọn giỏ</span>
        <button
          v-for="b in BASKETS" :key="b.id" class="chip" :class="{ on: b.id === state.basketId }"
          role="radio" :aria-checked="b.id === state.basketId" @click="pickBasket(b)"
        >
          {{ b.name }} · {{ fmtVnd(b.price) }}
        </button>
      </div>

      <nav class="tabs" role="tablist" aria-label="Loại sản phẩm">
        <button
          v-for="c in CATEGORIES" :key="c.id" class="tab" :class="{ on: c.id === tab }"
          role="tab" :aria-selected="c.id === tab" @click="tab = c.id"
        >
          {{ c.name }}
          <span v-if="countByCat[c.id]" class="badge">{{ countByCat[c.id] }}</span>
        </button>
      </nav>

      <div class="layout">
        <div class="catalog">
          <div class="filters">
            <input v-model="q" type="search" placeholder="Tìm sản phẩm..." aria-label="Tìm sản phẩm" />
            <select v-model="maker" aria-label="Nhà sản xuất">
              <option value="">Tất cả nhà sản xuất</option>
              <option v-for="m in makers" :key="m" :value="m">{{ m }}</option>
            </select>
          </div>

          <div v-if="shown.length" class="grid">
            <article v-for="p in shown" :key="p.id" class="card">
              <div class="thumb">
                <img v-if="p.topImg" :src="p.topImg" :alt="p.name" loading="lazy"
                    :style="{ transform: `scale(${p.imgScale || 1})` }" />
                <span v-else>{{ p.name }}</span>
              </div>
              <h3>{{ p.name }}</h3>
              <div v-if="hasBothPoses(p)" class="seg" role="group" aria-label="Tư thế đặt">
                <button
                  v-for="k in ['nam', 'dung']" :key="k" type="button"
                  :class="{ on: poseKey(p) === k }" @click="poseChoice[p.id] = k"
                >{{ k === 'nam' ? 'Nằm' : 'Đứng' }}</button>
              </div>
              <label v-if="poseKey(p) === 'nam'" class="opt">
                <input type="checkbox" v-model="diag[p.id]" /> Đặt chéo trong giỏ
              </label>
              <label v-if="poseKey(p) === 'dung' && basket.foam" class="opt">
                Nghiêng bằng xốp
                <select :value="tiltChoice[p.id] || 0" @change="tiltChoice[p.id] = +$event.target.value">
                  <option :value="0">Không</option>
                  <option v-for="t in TILTS" :key="t" :value="t">{{ t }}° (+{{ fmtVnd(FOAM.price) }})</option>
                </select>
              </label>
              <p class="mk">{{ p.maker }} · {{ poseOf(p).w }}×{{ poseOf(p).h }} cm, cao {{ poseOf(p).z }} cm</p>
              <p class="pr">{{ fmtVnd(p.price) }}</p>
              <button class="add" @click="add(p)">Thêm vào giỏ</button>
            </article>
          </div>
          <p v-else class="empty">Không có sản phẩm phù hợp.</p>
        </div>

        <aside ref="panel" class="panel">
          <h2>Giỏ của tôi</h2>
          <p class="sub">{{ basket.name }} · mặt trong {{ basket.w }}×{{ basket.h }} cm, sâu {{ basket.depth }} cm</p>

          <BasketInterior @notice="notice" />

          <p class="cap">Xem trước</p>
          <BasketPreview />

          <div class="bar"><i :style="{ width: fillPercent + '%' }"></i></div>
          <p class="sub">Đã lấp {{ fillPercent }}% diện tích, {{ state.items.length }} món</p>

          <p class="cap">Nhìn từ bên</p>
          <BasketSideView />
          <p class="sub">
            <template v-if="protrusion > 0">Cao nhất {{ tallest }} cm, nhô {{ protrusion }} cm khỏi miệng giỏ.</template>
            <template v-else>Tất cả quà nằm gọn trong giỏ. Chọn tư thế Đứng để quà nhô ra ngoài.</template>
          </p>

          <div class="qty">
            <span>Số giỏ</span>
            <span>
              <button aria-label="Giảm" @click="setQty(state.qty - 1)">−</button>
              <input type="number" min="1" :value="state.qty" aria-label="Số giỏ" @input="setQty(+$event.target.value)" />
              <button aria-label="Tăng" @click="setQty(state.qty + 1)">+</button>
            </span>
          </div>
          <p class="sub">
            <template v-if="discountPct">Chiết khấu {{ discountPct }}%. </template>
            <template v-if="nextTier">Đặt thêm {{ nextTier.min - state.qty }} giỏ để giảm {{ nextTier.pct }}%.</template>
          </p>

          <div class="sum"><span>Tạm tính</span><b>{{ fmtVnd(total) }}</b></div>
          <p v-if="discountPct" class="sub">Giá gốc {{ fmtVnd(subtotal) }}</p>

          <div v-if="done" class="ok">Đã gửi yêu cầu. Nhân viên sẽ gọi lại sớm.</div>
          <form v-else @submit.prevent="submit">
            <input v-model="name" placeholder="Họ và tên" autocomplete="name" />
            <input v-model="phone" type="tel" placeholder="Số điện thoại" autocomplete="tel" />
            <textarea v-model="note" rows="2" placeholder="Ghi chú (không bắt buộc)"></textarea>
            <input v-model="trap" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true" />
            <button class="send" :disabled="sending">{{ sending ? 'Đang gửi...' : 'Gửi yêu cầu báo giá' }}</button>
            <button type="button" class="ghost" @click="clearItems">Xóa hết</button>
          </form>
          <p class="sub">Hình chỉ minh họa cách bố trí. Giá chốt do nhân viên xác nhận.</p>
        </aside>
      </div>

      <div class="mbar">
        <span>{{ state.items.length }} món · {{ fmtVnd(total) }}</span>
        <button @click="panel?.scrollIntoView({ behavior: 'smooth' })">Xem giỏ</button>
      </div>

      <p v-if="msg" class="toast" role="status">{{ msg }}</p>
    </section>
  </template>

  <style scoped>
  .mix { --brand: #c0143c; --line: #ead9c3; --thumb-h: 140px; max-width: 1800px; margin: 0 auto; padding: 16px; }
  .baskets { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; }
  .lbl { font-weight: 600; margin-right: 4px; }
  .chip, .tab { font: inherit; cursor: pointer; border: 1px solid var(--line); background: #fff; border-radius: 999px; padding: 8px 14px; }
  .chip.on, .tab.on { background: var(--brand); border-color: var(--brand); color: #fff; }
  .tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 14px; position: sticky; top: 0; background: #fff; z-index: 5; }
  .tab { white-space: nowrap; }
  .badge { margin-left: 6px; background: #fff; color: var(--brand); border-radius: 999px; padding: 0 7px; font-size: 12px; font-weight: 700; }
  .tab:not(.on) .badge { background: var(--brand); color: #fff; }
  .layout { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 20px; align-items: start; }
  .filters { display: flex; gap: 8px; margin-bottom: 12px; }
  .filters input, .filters select { font: inherit; padding: 9px 12px; border: 1px solid var(--line); border-radius: 8px; flex: 1; min-width: 0; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; }
  .card { border: 1px solid var(--line); border-radius: 10px; padding: 10px; background: #fff; display: flex; flex-direction: column; gap: 4px; }
  .thumb { height: var(--thumb-h); overflow: hidden; display: flex; align-items: center; justify-content: center; background: #f6efe4; border-radius: 8px; font-size: 13px; color: #6f5b52; text-align: center; padding: 6px; box-sizing: border-box;}
  .thumb img { width: 100%; height: 100%;  object-fit: contain;}
  .card h3 { font-size: 15px; margin: 6px 0 0; }
  .seg { display: flex; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
  .seg button { flex: 1; border: 0; background: #fff; padding: 6px; font: inherit; font-size: 13px; cursor: pointer; }
  .seg button.on { background: var(--brand); color: #fff; font-weight: 600; }
  .mk { margin: 0; font-size: 12px; color: #6f5b52; }
  .pr { margin: 0; color: var(--brand); font-weight: 700; }
  .add { margin-top: auto; border: 0; border-radius: 8px; background: var(--brand); color: #fff; padding: 9px; font: inherit; font-weight: 600; cursor: pointer; }
  .empty { color: #6f5b52; }
  .panel { position: sticky; top: 56px; max-height: calc(100vh - 70px); overflow-y: auto; padding-bottom: 80px; border: 2px solid var(--brand); border-radius: 12px; padding-left: 14px; padding-right: 14px; padding-top: 14px; background: #fff;}
  .panel h2 { margin: 0; font-size: 18px; color: var(--brand); }
  .sub { margin: 4px 0 8px; font-size: 12px; color: #6f5b52; }
  .cap { margin: 10px 0 4px; font-size: 13px; font-weight: 600; }
  .bar { height: 6px; border-radius: 3px; background: #eee; overflow: hidden; margin-top: 8px; }
  .bar i { display: block; height: 100%; background: var(--brand); }
  .qty, .sum { display: flex; justify-content: space-between; align-items: center; margin: 8px 0; font-size: 14px; }
  .qty button { width: 30px; height: 30px; border: 1px solid var(--line); background: #fff; border-radius: 6px; cursor: pointer; }
  .qty input { width: 56px; text-align: center; padding: 6px; border: 1px solid var(--line); border-radius: 6px; margin: 0 4px; font: inherit; }
  form { display: grid; gap: 8px; }
  form input, form textarea { font: inherit; padding: 9px 12px; border: 1px solid var(--line); border-radius: 8px; width: 100%; box-sizing: border-box; }
  .trap { position: absolute; left: -9999px; }
  .send { border: 0; border-radius: 8px; background: var(--brand); color: #fff; padding: 11px; font: inherit; font-weight: 700; cursor: pointer; }
  .send:disabled { opacity: 0.6; }
  .ghost { border: 0; background: none; color: #6f5b52; cursor: pointer; font: inherit; }
  .ok { background: #e6f4e4; color: #1d5c2a; padding: 12px; border-radius: 8px; font-weight: 600; }
  .toast { position: fixed; left: 50%; bottom: 76px; transform: translateX(-50%); background: #2a1a14; color: #fff; padding: 10px 16px; border-radius: 8px; max-width: 90vw; z-index: 30; margin: 0; font-size: 14px; }
  .mbar { display: none; }
  .opt { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #6f5b52; }
  .opt select { flex: 1; font: inherit; font-size: 12px; padding: 3px; border: 1px solid var(--line); border-radius: 6px; }
  


@media (max-width: 1900px) {

  /* Layout */
  .layout {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 16px;
  }

  /* SỬA LỖI PANEL BỊ GIỚI HẠN CUỘN */
  .panel { position: static; max-height: none; }

  /* Form đăng ký */
  .panel form {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
    width: 100%;
  }

  .panel form input,
  .panel form textarea {
    display: block;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }

  /* Nút gửi yêu cầu */
  .panel .send {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;

    position: relative;
    width: 100%;
    min-height: 48px;

    margin-top: 5px;
    padding: 13px;

    z-index: 10;
  }

  .panel .ghost {
    display: block;
    width: 100%;
    padding: 10px;
  }

  /* Thanh giỏ hàng dưới màn hình */
  .mbar {
    display: flex;
    position: fixed;

    left: 0;
    right: 0;
    bottom: 0;

    justify-content: space-between;
    align-items: center;

    padding: 10px 16px
      calc(10px + env(safe-area-inset-bottom));

    background: var(--brand);
    color: white;

    z-index: 20;
  }

  .mix {
    padding-bottom: 110px;
  }
}
  </style>