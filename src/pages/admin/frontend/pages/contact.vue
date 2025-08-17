
<script setup lang="ts" >
import FormInput from '../../../../components/ui/FormInput.vue';
import FormSelect from '../../../../components/ui/FormSelect.vue';
import Button from '../../../../components/ui/Button.vue';
import { useForm } from 'vee-validate';
import {contactSchema} from '../validations/contact'
import {ref} from 'vue'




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
  validationSchema: contactSchema
})

const onSubmit = handleSubmit((values) => {
  console.log('Form submitted:', values)
  resetForm()
})


</script>


<template>

  <section class="body-gradient-bg" >
    <div class="container">
      <h1 class="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">تواصل معنا</h1>
      <form @submit.prevent="onSubmit" class="space-y-6 mt-14 md:mt-18 lg:mt-20" >
        <FormInput name="name" placeholder="أدخل اسمك"  />
        <FormInput type="email" name="email" placeholder="البريد الالكتروني"  />
        <FormSelect  v-model="selectedCountry" optionValue="dialCode" name="country_key" :options="countries" placeholder="Egypt(+20)"/>
        <FormInput type="tel" name="phone" placeholder="رقم التليفون"  />
        <FormInput type="textarea" name="message" placeholder="رسالتك"  />
        <div class="!mt-10">
          <Button title="ارسال" />
        </div>
      </form>
    </div>
  </section>
  
</template>



