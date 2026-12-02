
<script setup>
import { ref, computed } from 'vue'

// Danh sách bộ lọc
const filters = ref([
  {
    key: 'category',
    label: 'Loại',
    options: ['Vang đỏ', 'Vang trắng', 'Vang hồng']
  },
  {
    key: 'manufacturer',
    label: 'Nhà sản xuất',
    options: ['Torres', 'Chateau', 'Jacob Creek']
  },
  {
    key: 'origin',
    label: 'Xuất xứ',
    options: ['Pháp', 'Chile', 'Ý', 'Úc']
  },
  {
    key: 'price',
    label: 'Giá',
    options: ['Dưới 500K', '500K - 1 triệu', 'Trên 1 triệu']
  }
])

const selectedFilters = ref({})

// Danh sách rượu
const wines = ref([
  {
    id: 1,
    name: 'Feriano',
    category: 'Vang đỏ',
    manufacturer: 'Torres',
    origin: 'Pháp',
    price: 450000,
    image: '/images/wine-1.png'
  },
  {
    id: 2,
    name: 'Sedona',
    category: 'Vang đỏ',
    manufacturer: 'Jacob Creek',
    origin: 'Úc',
    price: 650000,
    image: '/images/wine-2.png'
  },
  {
    id: 3,
    name: 'Fresbella',
    category: 'Vang trắng',
    manufacturer: 'Chateau',
    origin: 'Ý',
    price: 1200000,
    image: '/images/wine-3.png'
  },
  {
    id: 4,
    name: 'Bastille',
    category: 'Vang đỏ',
    manufacturer: 'Torres',
    origin: 'Pháp',
    price: 850000,
    image: '/images/wine-4.png'
  }
])

// Lọc sản phẩm
const filteredWines = computed(() => {
  return wines.value.filter(wine => {
    return Object.entries(selectedFilters.value).every(
      ([key, value]) => {
        if (!value) return true

        if (key === 'price') {
          if (value === 'Dưới 500K') return wine.price < 500000
          if (value === '500K - 1 triệu') {
            return wine.price >= 500000 &&
                   wine.price <= 1000000
          }
          if (value === 'Trên 1 triệu') {
            return wine.price > 1000000
          }
        }

        return wine[key] === value
      }
    )
  })
})

// Thêm bộ lọc
function addFilter(filter) {
  filters.value.push(filter)
}

// Thêm rượu
function addWine(wine) {
  wines.value.push({
    id: Date.now(),
    ...wine
  })
}

// Thêm giỏ hàng
const cart = ref([])

function addToCart(wine) {
  const existing = cart.value.find(
    item => item.id === wine.id
  )

  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({
      ...wine,
      quantity: 1
    })
  }
}
</script>

<template>
  <div class="content-container">

    <!-- FILTER -->
    <div class="filter-container">
      <div
        v-for="filter in filters"
        :key="filter.key"
        class="filter-item"
      >
        <select v-model="selectedFilters[filter.key]">
          <option value="">
            {{ filter.label }}: Tất cả
          </option>

          <option
            v-for="option in filter.options"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>
      </div>
    </div>

    <!-- WINE LIST -->
    <div class="wine-grid">

      <div
        v-for="wine in filteredWines"
        :key="wine.id"
        class="wine-card"
      >
        <div class="wine-image">
          <img :src="wine.image" :alt="wine.name">
        </div>

        <div class="wine-info">
          <div class="wine-name">
            {{ wine.name }}
          </div>

          <div class="wine-description">
            {{ wine.manufacturer }}
          </div>

          <div class="wine-price">
            {{ wine.price.toLocaleString('vi-VN') }} đ
          </div>
        </div>

        <button
          class="add-cart"
          @click="addToCart(wine)"
        >
          🛒 Thêm vào giỏ
        </button>
      </div>

    </div>

    <div v-if="filteredWines.length === 0">
      Không tìm thấy sản phẩm phù hợp.
    </div>

  </div>
</template>

<style scoped>
.content-container {
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 15px;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.filter-container {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  white-space: nowrap;
  padding-bottom: 15px;
}

.filter-item {
  flex-shrink: 0;
}

.filter-item select {
  padding: 8px 12px;
  border: 1px solid #e5dddd;
  border-radius: 20px;
  background: #fffaf8;
}

.wine-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.wine-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: 10px 8px;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  box-sizing: border-box;
}

.wine-image {
  width: 100%;
  height: 140px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.wine-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.wine-info {
  width: 100%;
  text-align: center;
  margin-top: 8px;
}

.wine-name {
  font-size: 13px;
  font-weight: bold;
}

.wine-description {
  font-size: 12px;
  color: #888;
  margin-top: 5px;
}

.wine-price {
  font-size: 13px;
  font-weight: bold;
  color: #bd1234;
  margin-top: 5px;
}

.add-cart {
  width: 100%;
  margin-top: 10px;
  padding: 8px 3px;
  background: #bd1234;
  color: white;
  border: none;
  border-radius: 7px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .wine-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
