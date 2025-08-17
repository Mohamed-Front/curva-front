<script setup lang="ts">
  type SizeType = 'xl' | 'lg';
  const {src , rotate = false , size = 'xl' } = defineProps<{ src?: string , rotate?:boolean , size?:SizeType }>();
  const sizes :Record< SizeType , string> = {
    xl : 'w-[270px] h-[270px] md:w-[370px] md:h-[370px] xl:w-[538px] xl:h-[538px]',
    lg : 'w-[240px] h-[240px] md:w-[290px] md:h-[290px] xl:w-[400px] xl:h-[400px]'
  }

  const currentSize = sizes[size]

</script>

<template>
<div class='w-full h-full relative' > 
  <div
    :class="currentSize"
    class="main-gradient-bg  rounded-full mx-auto border-[20px] border-gray flex items-center justify-center"
  >
    
  
  </div>
  <img
  :src="src"
  :class=" rotate ? '-rotate-[20.91deg] max-w-[300px] max-md:w-full max-h-[400px] lg:max-w-[400px] xl:max-w-[500px] lg:max-h-[500px] xl:max-h-[600px]' : 'max-w-[300px] max-md:w-full max-h-[400px] lg:max-w-[400px] xl:max-w-[500px] lg:max-h-[600px] xl:max-h-[700px]'"
  class='object-contain absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '
  alt=""
/>

</div>
</template>
