
<script setup lang="ts" >
import Header from '../pages/admin/frontend/components/layouts/header.vue';
import Footer from '../pages/admin/frontend/components/layouts/footer.vue';

</script>

<template>
  <Header/>
    <main class="!text-white" >
    <router-view></router-view>
    </main>
  <Footer/>
</template>




