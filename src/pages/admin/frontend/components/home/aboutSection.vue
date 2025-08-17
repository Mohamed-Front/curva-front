


<script setup lang="ts" >
import ListItemAbout from '../ui/listItemAbout.vue';
import CircleShape from '../ui/circleShape.vue';

import aboutImg from '../../../../../assets/about.png';



</script>






<template>
  <section class="section-about" >
    <div class="container">
      <div class="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        <div class="content space-y-4 md:space-y-6 lg:space-y-8">
          <h2 class="text-primary text-3xl md:text-4xl lg:text-5xl font-semibold " >نبذة عن Curva</h2>
          <p class="text-black/80 text-xl md:text-2xl xl:text-3xl font-normal">لعبة جماعية ممتعة، تحتوي على ٦ فئات مختلفة و ٣٦ سؤال يختبر معلوماتكم، و عشان نضيف الحماس للجمعة ضفنا ٣ وسائل مساعدة لكل فريق، اختاروهم بعناية</p>
          <ul class="flex items-center max-md:justify-between   md:gap-16 lg:gap-16 xl:gap-[4rem]  text-center features-list !mt-12 md:!mt-16">
              
              <ListItemAbout title="تحتوي" />
              <ListItemAbout title="ذكاء" />
              <ListItemAbout title="متعة" />
              <ListItemAbout title="ترفيه" />
              
          </ul>

        </div>
        
        <CircleShape :src="aboutImg" :rotate="true" />
      </div>
    </div>
  </section>
</template>







<style scoped>

  .section-about .features-list li {
    @apply bg-gradient-to-r relative z-10 from-[#8BAEEA] to-[#7989BA] rounded-full p-1;
    
  }
  
  .section-about .features-list li:not(:last-child)::after {
    @apply block h-[4px] !w-full absolute top-1/2 -left-full -translate-y-1/2 overflow-hidden bg-gradient-to-r from-[#8BAEEA] to-[#7989BA];
    content: '';
    


  }

</style>