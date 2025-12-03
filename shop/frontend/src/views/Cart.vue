<template>
  <div class="cart">
    <div class="container">
      <h1 style="margin: 2rem 0;">Корзина</h1>

      <div v-if="loading" class="loading">Загрузка корзины...</div>
      <div v-else-if="!cart || !cart.items || cart.items.length === 0" class="empty-cart">
        <h2>Корзина пуста</h2>
        <p>Добавьте товары из каталога</p>
        <router-link to="/catalog" class="btn btn-primary" style="margin-top: 1rem; display: inline-block;">
          Перейти в каталог
        </router-link>
      </div>
      <div v-else>
        <div class="cart-items">
          <div v-for="item in cart.items" :key="item._id" class="cart-item">
            <img :src="item.product.image" :alt="item.product.name" class="cart-item-image" />
            <div class="cart-item-info">
              <div class="cart-item-name">{{ item.product.name }}</div>
              <div class="cart-item-price">{{ formatPrice(item.product.price) }} ₽</div>
              <div class="cart-item-controls">
                <div class="quantity-control">
                  <button @click="updateQuantity(item._id, item.quantity - 1)">-</button>
                  <span>{{ item.quantity }}</span>
                  <button @click="updateQuantity(item._id, item.quantity + 1)">+</button>
                </div>
                <button @click="removeItem(item._id)" class="btn btn-danger">Удалить</button>
              </div>
            </div>
          </div>
        </div>

        <div class="cart-total">
          <h3>Итого: {{ formatPrice(totalPrice) }} ₽</h3>
          <button @click="clearCart" class="btn btn-secondary" style="margin-top: 1rem;">Очистить корзину</button>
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
  name: 'Cart',
  setup() {
    const router = useRouter();
    const cart = ref(null);
    const loading = ref(true);

    const totalPrice = computed(() => {
      if (!cart.value || !cart.value.items) return 0;
      return cart.value.items.reduce((total, item) => {
        return total + (item.product.price * item.quantity);
      }, 0);
    });

    const fetchCart = async () => {
      try {
        loading.value = true;
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/');
          return;
        }
        const response = await api.get('/cart');
        cart.value = response.data;
      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          router.push('/');
        } else {
          console.error('Error fetching cart:', error);
        }
      } finally {
        loading.value = false;
      }
    };

    const updateQuantity = async (itemId, quantity) => {
      if (quantity < 1) return;
      try {
        await api.put(`/cart/update/${itemId}`, { quantity });
        await fetchCart();
      } catch (error) {
        alert('Ошибка при обновлении количества');
      }
    };

    const removeItem = async (itemId) => {
      try {
        await api.delete(`/cart/remove/${itemId}`);
        await fetchCart();
      } catch (error) {
        alert('Ошибка при удалении товара');
      }
    };

    const clearCart = async () => {
      if (!confirm('Вы уверены, что хотите очистить корзину?')) return;
      try {
        await api.delete('/cart/clear');
        await fetchCart();
      } catch (error) {
        alert('Ошибка при очистке корзины');
      }
    };

    const formatPrice = (price) => {
      return new Intl.NumberFormat('ru-RU').format(price);
    };

    onMounted(() => {
      fetchCart();
    });

    return {
      cart,
      loading,
      totalPrice,
      updateQuantity,
      removeItem,
      clearCart,
      formatPrice
    };
  }
};
</script>

