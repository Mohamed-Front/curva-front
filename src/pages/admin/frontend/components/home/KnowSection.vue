<script setup lang="ts" >
import friendImg from '../../../../../assets/friend.png';
import handImg from '../../../../../assets/hand.png';
import mudImg from '../../../../../assets/mud.png';

import CardKnow from '../../components/ui/cardKnow.vue';

</script>


<template>

<section>
    <div class="container">
      <div class="content space-y-4 md:space-y-6 lg:space-y-8 text-center ">
        <h2 class="text-primary text-3xl md:text-4xl lg:text-5xl font-semibold " >اختبر معلوماتك          </h2>
        <p class="text-black/80 text-xl md:text-2xl xl:text-3xl font-normal">اختر الوسيلة المناسبة لمساعدتك في الحصول على النقاط</p>
      </div>
      <ul class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-18 xl:gap-24 mt-20 lg:mt-32 cards-list">
        <CardKnow :idx="1" :title="'إتصال بصديق'" 
        :desc="'صديقك اللي يعرف كل شي هذا وقته دق عليه !'" 
        :src="friendImg" 
        :imgTitle="'تستخدمها بعد ماتشوف السؤال'" />
        <CardKnow :idx="2" 
        :title="'جاوب جوابين'" 
        :desc="'!مترد بجوابين؟ هذي لك جاوب بالأثنين عشان تضمن النقاط'" 
        :src="handImg" 
        :imgTitle="'تستخدمها بعد ماتشوف السؤال'" />
        <CardKnow :idx="3" 
        :title="'الحفرة'"
         :desc="'!احفر لهم جاوب صح، و اخصم عدد النقاط اللي فزت فيها من نقاط الفريق الثاني'" 
         :src="mudImg" 
         :imgTitle="'تستخدمها قبل ماتشوف السؤال'" />
        
      </ul>
    </div>
  </section>

</template>