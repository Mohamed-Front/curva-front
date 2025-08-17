



<template>

  <section class="body-gradient-bg" >
    <div class="container">
      <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">تسجيل دخول</h1>
      <form class="space-y-6 mt-14 md:mt-18 lg:mt-20" >
        <FormInput type="email" name="email" placeholder="البريد الالكتروني"  />
        <FormInput type="password" name="password" placeholder="كلمة السر"  />
        <div class="flex items-center justify-between gap-4">
          <RouterLink to="/forget-password" class=" text-lg md:text-xl lg:text-2xl" >تسيت كلمة المرور؟</RouterLink>
          <RouterLink to="/register" class="text-lg md:text-xl lg:text-2xl underline" >انشاء حساب جديد</RouterLink>
        </div>

        <Button title="تسجيل الدخول" />
      </form>
    </div>
  </section>

</template>



