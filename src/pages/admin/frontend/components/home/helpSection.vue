
<script setup lang="ts" >
import CircleShape from '../ui/circleShape.vue';

import gamerImg from '../../../../../assets/gamer.png';


</script>






<template>
   <section class="lg:mb-12" >
    <div class="container">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-4 items-center">
        <CircleShape :src="gamerImg" size="lg" />
        <div class="content space-y-8 md:space-y-10 lg:space-y-16">
          <div class='space-y-4 md:space-y-6 lg:space-y-8' >
            <h2 class="text-primary text-3xl md:text-4xl lg:text-5xl font-semibold " >وسائل المساعدة
            </h2>
            <p class="text-black/80 text-xl md:text-2xl xl:text-3xl font-normal">هي لعبة رياظية ممتعة مناسبة لجميع الاعمار فيها تختبر معلومات جمعتكم، اللعبة تشمل جميع انواع الاسئلة حسب الفئة المختارة.</p>
          </div>
          <RouterLink to="/create-game" class="block" >
            <button class='bg-gradient-to-b from-primary-light/70 via-primary-light to-primary py-4 px-20 md:px-24 rounded-2xl text-white text-2xl md:text-3xl ' >إنشاء لعبة</button>
          </RouterLink>
     
         
        </div> 
        </div>
    </div>
  </section>
</template>







