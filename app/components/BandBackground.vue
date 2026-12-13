<script setup lang="ts">
const props = defineProps<{ dark: boolean }>()

const canvas = ref<HTMLCanvasElement | null>(null)
useSpriteBackground(canvas, props.dark)
</script>

<template>
  <div class="bgwrap" aria-hidden="true">
    <div class="grid" />
    <canvas ref="canvas" class="sprites" />
  </div>
</template>
