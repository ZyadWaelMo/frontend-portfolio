<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null)
useCursorTrail(canvas)
</script>

<template>
  <canvas ref="canvas" class="fx" aria-hidden="true" />
</template>
