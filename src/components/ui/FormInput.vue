<script setup lang="ts">
import InputText from 'primevue/inputtext';
import Password from 'primevue/password';
import Calendar from 'primevue/calendar';
import Textarea from 'primevue/Textarea';
import { defineProps } from 'vue';
import { useField , ErrorMessage } from 'vee-validate';




const { name: InputName, placeholder, type = 'text' } = defineProps<{ name: string, type?: string, placeholder?: string, label?: string }>()
const { value } = useField<string>(InputName)



</script>

<template>
  <fieldset class="relative form-input space-y-2 ">

    <Password v-if="type === 'password'" :id="InputName" :type="type" v-model="value" :name="InputName"
      :placeholder="placeholder" toggleMask :feedback="false" :inputProps="{ name: InputName }" class="!w-full"
      inputClass="!w-full !rounded-[15px] !border-white !h-[75px] md:!h-[95px] !bg-white/5 !text-white !placeholder-white/50  focus:!shadow-secondary !outline-none !shadow-[ -1.16px_2.31px_3.07px_0px_#00000040 ] !text-xl md:!text-2xl" />

    <!-- Date Picker -->
    <Calendar v-else-if="type === 'date'" :id="InputName" :type="type" v-model="value" :name="InputName"
      :placeholder="placeholder" dateFormat="yy-mm-dd" showIcon class="!w-full"
      inputClass="!w-full relative !rounded-[15px] !border-white !h-[75px] md:!h-[95px] !bg-white/5 !text-white !placeholder-white/50 focus:!shadow-secondary !outline-none !shadow-[ -1.16px_2.31px_3.07px_0px_#00000040 ] !text-xl md:!text-2xl" />
    
      <!-- textarea -->
    <Textarea v-else-if="type === 'textarea'" rows="10" cols="30" :id="InputName" :type="type" v-model="value" :name="InputName"
      :placeholder="placeholder" class="!w-full relative !rounded-[15px] !border-white   !bg-white/5 !text-white !placeholder-white/50 focus:!shadow-secondary !outline-none !shadow-[ -1.16px_2.31px_3.07px_0px_#00000040 ] !text-xl md:!text-2xl"
      />

    <InputText v-else :id="InputName" :type="type" v-model="value" :name="InputName" :placeholder="placeholder"
      class="!w-full !rounded-[15px] !border-white !h-[75px] md:!h-[95px] !bg-white/5 !text-white !placeholder-white/50  focus:!shadow-secondary !outline-none !shadow-[ -1.16px_2.31px_3.07px_0px_#00000040 ] !text-xl md:!text-2xl" />
     <ErrorMessage :name="InputName"  class="text-red-500 text-lg block " />
  </fieldset>
</template>

<!-- prettier-ignore -->
<style>
.form-input .p-datepicker-trigger {
  @apply !bg-transparent !border-none !shadow-none !absolute !left-[.75rem] !top-1/2 !-translate-y-1/2 !text-3xl !text-[#A8BEFB];

}

.form-input .p-datepicker-trigger .p-icon {
  @apply !w-[1.5rem] md:!w-[2rem] !h-[1.5rem] md:!h-[2rem];
}

.form-input .p-input-icon-right>.p-inputtext {
  padding-right: .75rem !important;
  padding-left: 2.5rem !important;
}

.form-input .p-input-icon-right>svg:last-of-type {
  right: unset !important;
  left: 1.5rem !important;
  color: #A8BEFB !important;
  @apply text-3xl !w-[1.5rem] md:!w-[2rem] !h-[1.5rem] md:!h-[2rem];
}
</style>
