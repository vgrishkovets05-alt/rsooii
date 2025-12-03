<template>
  <div id="app">
    <header>
      <div class="container">
        <div class="logo">🪵 Магазин деревянных изделий</div>
        <nav>
          <ul>
            <li><router-link to="/">Главная</router-link></li>
            <li><router-link to="/catalog">Каталог</router-link></li>
            <li><router-link to="/cart">Корзина</router-link></li>
          </ul>
        </nav>
        <div class="user-info">
          <span v-if="user">{{ user.name }}</span>
          <button v-if="user" @click="logout" class="btn btn-secondary">Выйти</button>
          <button v-else @click="showLogin = true" class="btn btn-primary">Войти</button>
        </div>
      </div>
    </header>

    <main>
      <router-view />
    </main>

    <!-- Auth Modal -->
    <div v-if="showLogin || showRegister" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <h2>{{ showLogin ? 'Вход' : 'Регистрация' }}</h2>
        <form @submit.prevent="showLogin ? handleLogin() : handleRegister()">
          <div class="form-group">
            <label>Имя</label>
            <input v-model="authForm.name" type="text" required v-if="!showLogin" />
            <span v-if="errors.name" class="error">{{ errors.name }}</span>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input v-model="authForm.email" type="email" required />
            <span v-if="errors.email" class="error">{{ errors.email }}</span>
          </div>
          <div class="form-group">
            <label>Пароль</label>
            <input v-model="authForm.password" type="password" required />
            <span v-if="errors.password" class="error">{{ errors.password }}</span>
          </div>
          <span v-if="errors.general" class="error">{{ errors.general }}</span>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
            {{ showLogin ? 'Войти' : 'Зарегистрироваться' }}
          </button>
          <button type="button" @click="toggleAuth" class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;">
            {{ showLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import api from './api';
import { useRouter } from 'vue-router';

export default {
  name: 'App',
  setup() {
    const router = useRouter();
    const user = ref(null);
    const showLogin = ref(false);
    const showRegister = ref(false);
    const authForm = ref({
      name: '',
      email: '',
      password: ''
    });
    const errors = ref({});

    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const response = await api.get('/auth/me');
          user.value = response.data.user;
        }
      } catch (error) {
        localStorage.removeItem('token');
        delete api.defaults.headers.common['Authorization'];
      }
    };

    const handleLogin = async () => {
      errors.value = {};
      try {
        const response = await api.post('/auth/login', {
          email: authForm.value.email,
          password: authForm.value.password
        });
        localStorage.setItem('token', response.data.token);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        user.value = response.data.user;
        closeModal();
        authForm.value = { name: '', email: '', password: '' };
      } catch (error) {
        errors.value.general = error.response?.data?.message || 'Ошибка входа';
      }
    };

    const handleRegister = async () => {
      errors.value = {};
      try {
        const response = await api.post('/auth/register', authForm.value);
        localStorage.setItem('token', response.data.token);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        user.value = response.data.user;
        closeModal();
        authForm.value = { name: '', email: '', password: '' };
      } catch (error) {
        errors.value.general = error.response?.data?.message || 'Ошибка регистрации';
      }
    };

    const logout = () => {
      localStorage.removeItem('token');
      delete api.defaults.headers.common['Authorization'];
      user.value = null;
      router.push('/');
    };

    const closeModal = () => {
      showLogin.value = false;
      showRegister.value = false;
      errors.value = {};
      authForm.value = { name: '', email: '', password: '' };
    };

    const toggleAuth = () => {
      showLogin.value = !showLogin.value;
      showRegister.value = !showRegister.value;
      errors.value = {};
    };

    onMounted(() => {
      checkAuth();
    });

    return {
      user,
      showLogin,
      showRegister,
      authForm,
      errors,
      handleLogin,
      handleRegister,
      logout,
      closeModal,
      toggleAuth
    };
  }
};
</script>

