
<script setup lang="ts" >
import FormInput from '../../../../../components/ui/FormInput.vue';
import Button from '../../../../../components/ui/Button.vue';
import FormSelect from '../../../../../components/ui/FormSelect.vue';
import Checkbox from 'primevue/checkbox';
import {registerSchema} from '../../validations/auth'
import { useForm } from 'vee-validate';
import { ref } from 'vue';

const checked = ref(false);


const selectedCountry = ref('+20');
const countries = ref([
  { name: 'Egypt (+20)', code: 'EG', dialCode: '+20' },
  { name: 'Saudi Arabia (+966)', code: 'SA', dialCode: '+966' },
  { name: 'United Arab Emirates (+971)', code: 'AE', dialCode: '+971' },
  { name: 'Kuwait (+965)', code: 'KW', dialCode: '+965' },
  { name: 'Qatar (+974)', code: 'QA', dialCode: '+974' },
  { name: 'Jordan (+962)', code: 'JO', dialCode: '+962' }
])




const {handleSubmit , resetForm } = useForm({
  validationSchema: registerSchema
})

const onSubmit = handleSubmit((values) => {
  console.log('Form submitted:', values)
  resetForm()
})




</script>






<template>

  <section class="body-gradient-bg" >
    <div class="container">
      <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">انشاء حساب جديد</h1>
      <form @submit.prevent="onSubmit" class="space-y-6 mt-14 md:mt-18 lg:mt-20" >

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 " >
          <FormInput type="text" name="firstName" placeholder="الاسم الاول"  />
          <FormInput type="text" name="lastName" placeholder="اسم العائلة"  />
        </div>
        <FormInput type="email" name="email" placeholder="البريد الالكتروني"  />
          <FormInput type="date" name="date" placeholder="تاريخ الميلاد"  />
          <FormSelect  v-model="selectedCountry" optionValue="dialCode" name="country_key" :options="countries" placeholder="Egypt(+20)"/>
          <FormInput type="tel" name="phone_number" placeholder="رقم التليفون"  />
          <FormInput type="password" name="password" placeholder="كلمة السر"  />
          <FormInput type="password" name="confirm_password" placeholder="تاكيد كلمة السر"  />
          
          <div class="my-8 flex items-center gap-2" >
            <Checkbox v-model="checked" binary class="!accent-secondary-dark" />
            <p class="flex items-center gap-1" ><span>اوافق علي</span><RouterLink to="/privacy" class="underline" >الشروط و الاحكام</RouterLink></p>
          </div>
          
          <div class="space-y-3" >
            <Button title="تسجيل" />
            <RouterLink to="/login" class="text-xl text-center underline block" >هل لديك حساب؟</RouterLink>
          </div>

      </form>
    </div>
  </section>
  
</template>


