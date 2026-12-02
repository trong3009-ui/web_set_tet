
<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  filters: {
    type: Array,
    default: () => []
  },
  products: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['add-to-cart'])

// Bộ lọc đang chọn
const selectedFilters = ref({})

// Reset bộ lọc khi đổi danh mục
watch(
  () => props.title,
  () => {
    selectedFilters.value = {}
  }
)

// Danh sách sản phẩm sau khi lọc
const filteredProducts = computed(() => {
  return props.products.filter(product => {
    return Object.entries(selectedFilters.value).every(
      ([key, value]) => {
        if (!value) return true

        if (key === 'price') {
          if (value === 'Dưới 500K') {
            return product.price < 500000
          }

          if (value === '500K - 1 triệu') {
            return product.price >= 500000 &&
                   product.price <= 1000000
          }

          if (value === 'Trên 1 triệu') {
            return product.price > 1000000
          }
        }

        return product[key] === value
      }
    )
  })
})

// Thêm giỏ hàng
function addToCart(product) {
  emit('add-to-cart', product)
}
</script>

<template>
  <div class="content-container">

    <h3>{{ title }}</h3>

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

    <!-- PRODUCT LIST -->
    <div class="wine-grid">

      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="wine-card"
      >
        <div class="wine-image">
          <img
            :src="product.image"
            :alt="product.name"
          >
        </div>

        <div class="wine-info">
          <div class="wine-name">
            {{ product.name }}
          </div>

          <div class="wine-description">
            {{ product.manufacturer || product.origin || '' }}
          </div>

          <div class="wine-price">
            {{ product.price.toLocaleString('vi-VN') }} đ
          </div>
        </div>

        <button
          class="add-cart"
          @click="addToCart(product)"
        >
          🛒 Thêm vào giỏ
        </button>

      </div>

    </div>

    <div v-if="filteredProducts.length === 0">
      Không tìm thấy sản phẩm phù hợp.
    </div>

  </div>
</template>

<style scoped>
@import '../../css/rules/ProductCatalog.css';
</style>