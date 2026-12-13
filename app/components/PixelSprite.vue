<script setup lang="ts">
import { BM, type SpriteName } from '~/data/sprites'

const props = withDefaults(defineProps<{ name: SpriteName; cell?: number; color?: string }>(), {
  cell: 6,
  color: '#ff4256',
})

const rows = computed(() => BM[props.name])
const cols = computed(() => rows.value[0]?.length ?? 0)

// One path per horizontal run of filled cells keeps the markup small.
const path = computed(() => {
  let d = ''
  rows.value.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      if (row[x] === '#') {
        const start = x
        while (row[x] === '#') x++
        d += `M${start} ${y}h${x - start}v1h-${x - start}z`
      } else {
        x++
      }
    }
  })
  return d
})
</script>

<template>
  <svg
    :width="cols * cell"
    :height="rows.length * cell"
    :viewBox="`0 0 ${cols} ${rows.length}`"
    shape-rendering="crispEdges"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="path" :fill="color" />
  </svg>
</template>
