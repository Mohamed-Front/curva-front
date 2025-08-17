<script setup lang="ts">
const props = defineProps<{
  title?: string
  onClick?: () => void
}>()
</script>

<template>
  <button
    v-bind="props"
    class="rounded-[15px] active:scale-95 transition-all duration-300 hover:from-secondary-light hover:to-secondary-dark bg-gradient-to-br border border-white from-secondary-dark to-secondary-light py-5 h-[75px] md:h-[95px] px-8 w-full text-xl md:text-2xl font-medium"
    @click="props.onClick"
  >
    {{ props.title || 'button title' }}
  </button>
</template>
