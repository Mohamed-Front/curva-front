
<script setup lang="ts" >
import FormInput from '../../../../../components/ui/FormInput.vue';
import Button from '../../../../../components/ui/Button.vue';
import { useForm } from 'vee-validate';
import {resetPasswordSchema} from '../../validations/auth'


const {handleSubmit , resetForm } = useForm({
  validationSchema: resetPasswordSchema
})

const onSubmit = handleSubmit((values) => {
  console.log('Form submitted:', values)
  resetForm()
})


</script>




<template>

  <section class="body-gradient-bg" >
    <div class="container">
      <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">اعادة ضبط كلمة السر</h1>
      <form @submit.prevent="onSubmit" class="space-y-6 mt-14 md:mt-18 lg:mt-20" >
        <FormInput type="password" name="password" placeholder="كلمة السر"  />
        <FormInput type="password" name="confirm_password" placeholder="تاكيد كلمة السر"  />

        <Button title="اعادة تعيين كلمة السر" />
      </form>
    </div>
  </section>
  
</template>



