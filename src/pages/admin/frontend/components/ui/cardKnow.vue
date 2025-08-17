<script setup lang="ts" >

const {title,desc, src , imgTitle,idx=1} = defineProps<{title?:string,desc?:string,src?:string,imgTitle?:string,idx?:string|number}>()

const colors = {
  1: 'from-[#F86969] to-[#DC2626]',
  2: 'from-[#E4813E] to-[#FF7416]',
  3: 'from-[#E9BA42] to-[#FBC539]',
} 

const color = colors[idx as keyof typeof colors]

const scale = idx == 2;

</script>


<template>

<li :class="[
  color,
  {
    'lg:scale-90': !scale,
    'lg:-mt-8 scale-100': scale
  }
]" class="card rounded-[35px] h-full bg-gradient-to-b px-8 py-10 flex flex-col gap-6 justify-between" >
          <div class="space-y-4 text-center">
            <h3 class="text-2xl text-white" >{{ title }}</h3>
            <p class="text-white/50 max-w-[300px] mx-auto" >{{ desc }}</p>
          </div>
          <div class='flex-grow flex jusutify-between flex-col' >
            <img :src="src" alt="" class='mx-auto aspect-square h-[300px] object-contain flex-grow' >
            <p class="hint bg-gradient-to-b from-[#292D39] to-[#777777] py-3 px-6 rounded-2xl text-white text-center border-4 border-[#292D39] ">{{ imgTitle }}</p>
          </div>
        </li>

</template>