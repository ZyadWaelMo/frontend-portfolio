<script setup lang="ts">
defineProps<{
  id: string
  tone: 'dark' | 'cherry'
  /** Draws the stair-step edge that joins this band to the one above. */
  edge?: boolean
}>()
</script>

<template>
  <section :id="id" :class="['band', tone]">
    <i v-if="edge" class="edge" aria-hidden="true" />
    <BandBackground :dark="tone === 'dark'" />
    <slot />
  </section>
</template>
