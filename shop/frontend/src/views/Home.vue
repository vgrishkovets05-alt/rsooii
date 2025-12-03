<template>
  <div class="home">
    <section class="hero">
      <div class="container">
        <h1>Добро пожаловать в наш магазин!</h1>
        <p>
          Мы специализируемся на продаже качественных изделий из дерева ручной работы. 
          В нашем каталоге вы найдете уникальные предметы интерьера, мебель и декоративные элементы, 
          созданные с любовью и вниманием к деталям.
        </p>
        <router-link to="/catalog" class="btn btn-primary" style="font-size: 1.125rem; padding: 0.75rem 2rem;">
          Перейти в каталог
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home'
};
</script>

