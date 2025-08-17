
<script setup lang="ts" >

const {title} = defineProps<{title?:string}>();

</script>

<template>

  <li>
    <div class=" w-[55px] h-[55px] text-black md:w-[80px] md:h-[80px] xl:w-[100px] xl:h-[100px] !rounded-full bg-[#D9E8FF] grid place-items-center text-base md:text-2xl lg:text-3xl ">
      {{ title }}
    </div>
  </li>


</template>