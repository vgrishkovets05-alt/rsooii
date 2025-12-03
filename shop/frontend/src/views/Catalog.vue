<template>
  <div class="catalog">
    <div class="container">
      <h1 style="margin: 2rem 0;">Каталог товаров</h1>

      <!-- Filters -->
      <div class="filters">
        <div class="filter-group">
          <label>Минимальная цена</label>
          <input v-model.number="filters.minPrice" type="number" placeholder="0" min="0" />
        </div>
        <div class="filter-group">
          <label>Максимальная цена</label>
          <input v-model.number="filters.maxPrice" type="number" placeholder="Без ограничений" min="0" />
        </div>
        <button @click="applyFilters" class="btn btn-primary">Применить фильтры</button>
        <button @click="clearFilters" class="btn btn-secondary">Сбросить</button>
      </div>

      <!-- Products Grid -->
      <div v-if="loading" class="loading">Загрузка товаров...</div>
      <div v-else-if="products.length === 0" class="loading">Товары не найдены</div>
      <div v-else class="products-grid">
        <div v-for="product in products" :key="product._id" class="product-card">
          <img :src="product.image" :alt="product.name" class="product-image" />
          <div class="product-info">
            <div class="product-name">{{ product.name }}</div>
            <div class="product-price">{{ formatPrice(product.price) }} ₽</div>
            <button 
              @click="addToCart(product._id)" 
              class="btn btn-success"
              :disabled="!isAuthenticated || addingToCart === product._id"
            >
              {{ addingToCart === product._id ? 'Добавление...' : 'В корзину' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import api from '../api';
import { useRouter } from 'vue-router';

export default {
  name: 'Catalog',
  setup() {
    const router = useRouter();
    const products = ref([]);
    const loading = ref(true);
    const addingToCart = ref(null);
    const filters = ref({
      minPrice: null,
      maxPrice: null
    });
    const appliedFilters = ref({});

    const isAuthenticated = computed(() => {
      return !!localStorage.getItem('token');
    });

    const fetchProducts = async () => {
      try {
        loading.value = true;
        const params = {};
        if (appliedFilters.value.minPrice) params.minPrice = appliedFilters.value.minPrice;
        if (appliedFilters.value.maxPrice) params.maxPrice = appliedFilters.value.maxPrice;
        
        const response = await api.get('/products', { params });
        products.value = response.data;
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        loading.value = false;
      }
    };

    const addToCart = async (productId) => {
      if (!isAuthenticated.value) {
        alert('Для добавления товара в корзину необходимо войти в систему');
        return;
      }

      try {
        addingToCart.value = productId;
        await api.post('/cart/add', { productId, quantity: 1 });
        alert('Товар добавлен в корзину!');
      } catch (error) {
        if (error.response?.status === 401) {
          alert('Для добавления товара в корзину необходимо войти в систему');
          localStorage.removeItem('token');
          router.push('/');
        } else {
          alert('Ошибка при добавлении товара в корзину');
        }
      } finally {
        addingToCart.value = null;
      }
    };

    const applyFilters = () => {
      appliedFilters.value = {
        minPrice: filters.value.minPrice || null,
        maxPrice: filters.value.maxPrice || null
      };
      fetchProducts();
    };

    const clearFilters = () => {
      filters.value = { minPrice: null, maxPrice: null };
      appliedFilters.value = {};
      fetchProducts();
    };

    const formatPrice = (price) => {
      return new Intl.NumberFormat('ru-RU').format(price);
    };

    onMounted(() => {
      fetchProducts();
    });

    return {
      products,
      loading,
      addingToCart,
      filters,
      isAuthenticated,
      addToCart,
      applyFilters,
      clearFilters,
      formatPrice
    };
  }
};
</script>

