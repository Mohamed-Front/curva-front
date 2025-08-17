
<script setup lang="ts" >
import Button from '../../../../../components/ui/Button.vue';



</script>




<template>

  <section class="body-gradient-bg text-center " >
    <div class="container">
      <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">curva</h1>
      <div  class="space-y-6 mt-12" >
        <h2 class="text-xl md:text-2xl lg:text-3xl xl:text-4xl" >مرحبًا User</h2>
        <p class="text-xl md:text-2xl lg:text-3xl lg:px-12 opacity-80" >نعتذر لتلقّيكم رسالة تعذر عملية تفعيل حسابكم عبر البريد الإلكتروني. يرجى استخدام كلمة مرور مؤقتة (OTP) لإعادة تعيين كلمة المرور.</p>
        <p class="px-8 py-4 text-start text-xl md:text-2xl lg:text-3xl border-l-4 border-secondary-light bg-white/30 " >كلمة المرور المؤقتة الحالية هي: 315260</p>
        <p class="space-y-4 text-xl md:text-2xl lg:text-3xl opacity-80" >
          <span class="block" >
            هذا الرمز صالح لمدة 15 دقيقة.
          </span>
          <span class="block" >
             إذا كنت ترغب في إعادة تعيين كلمة مرور يجب عليك التواصل عبر البريد الإلكتروني أو الاتصال بفريق الدعم
          </span>
          <span class="block" >شكرًا لإجتيازك!</span>
          <span class="block" >فريق الدعم</span>
        </p>
        <Button title="اعادة تعيين كلمة المرور" />
      </div>
    </div>
  </section>
  
</template>



