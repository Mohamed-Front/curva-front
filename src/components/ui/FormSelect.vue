<script setup lang="ts">
import Dropdown from 'primevue/dropdown'
import { defineProps } from 'vue'
import { useField , ErrorMessage } from 'vee-validate';

const {name:InputName , placeholder } = defineProps<{  
  modelValue: any
  options: any[]
  optionLabel?: string
  optionValue?: string
  placeholder?: string
  name: string
  disabled?: boolean
}>()
const { value } = useField<string>(InputName)

</script>

<template>
  <fieldset class="space-y-2" >
    <Dropdown
      v-model="value"
      :options="options"
      :optionLabel="optionLabel || 'name'"
      :optionValue="optionValue || 'id'"
      :placeholder="placeholder || 'اختر من القائمة'"
      :disabled="disabled"
      :inputClass="'!text-white !flex !items-center !text-2xl'"
      :inputProps="{ name: name }"
      class="!w-full !rounded-[15px] !border-white !h-[95px] !bg-white/5 focus:!shadow-secondary !outline-none !shadow-[ -1.16px_2.31px_3.07px_0px_#00000040 ] !text-2xl"
    />
    <ErrorMessage :name="InputName"  class="text-red-500 text-lg block " />
  </fieldset>
</template>
