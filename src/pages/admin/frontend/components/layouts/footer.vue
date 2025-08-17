
<script setup lang="ts" >


import facebook from '../../../../../assets/icons/facebook.png'
import insta from '../../../../../assets/icons/insta.png'
import twitter from '../../../../../assets/icons/twitter.png'
import tiktok from '../../../../../assets/icons/tiktok.png'

</script>

<template>
<footer class=" main-gradient-bg  py-10 pb-0  w-full ">
    <div class="container">
      
      <div class="flex items-start justify-between flex-wrap  max-md:flex-col gap-10 md:gap-4">
        <div class=" space-y-5 md:space-y-7">
          <h3 class="font-bold text-xl text-secondary-dark">اتصل بنا</h3>
          <div class="space-y-5">
            <div class="email space-y-1  text-white">
              <p>البريد الإلكتروني:</p>
              <a href="mailto:info@seenjeemkw.com" class="opacity-70 block" >info@seenjeemkw.com</a>
            </div>
            <div class="phone space-y-1 flex items-center gap-1 text-white">
              <p> الهاتف:</p>
              <a href="tel:+965 xxxx xxxx" class="opacity-70" > +965 xxxx xxxx</a>
            </div>
            <address class="phone space-y-1 flex items-center gap-1 text-white">
              <p>الكويت</p>
            </address>
          </div>
        </div>
        <div class="space-y-5 md:space-y-7">
          <h3 class="font-bold text-xl text-secondary-dark">روابط سريعة</h3>
          <ul class="flex flex-col gap-3 md:justify-center md:items-center">
            <li>
              <RouterLink to="/" class="text-white/70" >الرئيسية</RouterLink>
            </li>
            <li>
              <RouterLink to="/features" class="text-white/70" >المميزات</RouterLink>
            </li>
            <li>
              <RouterLink to="/about" class="text-white/70" >عن اللعبة</RouterLink>
            </li>
            <li>
              <RouterLink to="/contact-us" class="text-white/70" >اتصل بنا</RouterLink>
            </li>
          </ul>
        </div>
        <div class="space-y-5 md:space-y-7">
          <div class="space-y-4">
            <h3 class="font-bold text-[28px] text-secondary-dark">curva</h3>
            <p class="text-white" >لعبة ترايفيا كويتية تجمع بين المتعة والثقافة</p>
          </div>
          <div class="space-y-4">
            <h3 class="font-bold text-xl text-secondary-dark" >تابعنا</h3>
            <ul class="flex items-center gap-4">
              <li>
                <a href="#" class="text-primary-light h-[40px] w-[40px] hover:text-white group duration-300 hover:bg-primary-light bg-primary/20 text-2xl rounded-full grid place-items-center border border-primary-light"  >
                  <img :src="insta" alt="" class='object-contain duration-300 group-hover:filter group-hover:invert group-hover:brightness-0 ' >
                </a>
              </li>
              <li>
                <a href="#" class="text-primary-light h-[40px] w-[40px] hover:text-white group duration-300 hover:bg-primary-light bg-primary/20 text-2xl rounded-full grid place-items-center border border-primary-light"  >
                  <img :src="facebook" alt="" class='object-contain duration-300 group-hover:filter group-hover:invert group-hover:brightness-0 ' >
                </a>
              </li>
              <li>
                <a href="#" class="text-primary-light h-[40px] w-[40px] hover:text-white group duration-300 hover:bg-primary-light bg-primary/20 text-2xl rounded-full grid place-items-center border border-primary-light"  >
                  <img :src="tiktok" alt="" class='object-contain duration-300 group-hover:filter group-hover:invert group-hover:brightness-0 ' >
                </a>
              </li>
              <li>
                <a href="#" class="text-primary-light h-[40px] w-[40px] hover:text-white group duration-300 hover:bg-primary-light bg-primary/20 text-2xl rounded-full grid place-items-center border border-primary-light"  >
                  <img :src="twitter" alt="" class='object-contain duration-300 group-hover:filter group-hover:invert group-hover:brightness-0 ' >
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <img src="../../../../../assets/footer.svg" alt="" class="w-full" draggable="false" loading="lazy">
  </footer>
</template>
