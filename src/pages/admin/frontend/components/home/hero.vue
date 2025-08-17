
<script lang="ts" setup >
import WaveMask from '../ui/waveMask.vue';

import startImg from '../../../../../assets/start-game.png'

</script>

  <template>
   <!-- hero section  -->
  <section class="main-gradient-bg min-h-[calc(100dvh-80px)] grid place-items-center relative" >
    <div class="container">
      <div class="space-y-6 text-center text-white">
        <h1 class="text-5xl  md:text-7xl xl:text-8xl font-bold italic ">curva</h1>
        <p class="text-2xl md:text-3xl lg:text-[40px] font-semibold" >الجواب عليك، و السؤال علينا </p>
        <p class="text-xl md:text-2xl lg:text-3xl font-normal opacity-80">٦ فئات، ٣٦ سؤال، و معاهم ٣ وسائل مساعدة</p>
      </div>
  
      <!-- wave svg  -->
      <div class="wave absolute bottom-0 inset-x-0">
        <WaveMask/>
      </div>
      <!-- create game  -->
      <div class="create-game absolute bottom-0 rounded-t-3xl min-w-[260px] md:min-w-[210px] grid place-items-center left-1/2 -translate-x-1/2 bg-primary-300 pt-10 px-6">
        <RouterLink to="/create-game" class="absolute -top-9 left-1/2 -translate-x-1/2" >
          <button class="rounded-full w-[65px] md:w-[85px] h-[65px] md:h-[85px]   ">
            <img :src="startImg" alt="" class='object-cover w-full h-full' >
          </button>

        </RouterLink>
        
        <div class="rounded-t-2xl bg-primary-light text-white font-bold text-lg pt-6 pb-4 px-16">
          إنشاء لعبة
        </div>
      </div>

    </div>

  </section>


  </template>