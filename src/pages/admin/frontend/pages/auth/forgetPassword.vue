
<script setup lang="ts" >
import { useRouter } from 'vue-router';
import FormInput from '../../../../../components/ui/FormInput.vue';
import Button from '../../../../../components/ui/Button.vue';
import { useForm } from 'vee-validate';
import {forgetPasswordSchema} from '../../validations/auth'



const router = useRouter()

const {handleSubmit , resetForm } = useForm({
  validationSchema: forgetPasswordSchema
})

const onSubmit = handleSubmit((values) => {
  console.log('Form submitted:', values)
  resetForm()
  router.push('/reset-password'); 
})


</script>
<template>

  <section class="body-gradient-bg" >
    <div class="container">
      <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">نسيت كلمة السر</h1>
      <form @submit.prevent="onSubmit" class="space-y-6 mt-14 md:mt-18 lg:mt-20" >
        <FormInput type="email" name="email" placeholder="البريد الالكتروني"  />
        <Button  title="نسيت كلمة السر"  />
      </form>
    </div>
  </section>
  
</template>



