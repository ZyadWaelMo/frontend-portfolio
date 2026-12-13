<script setup lang="ts">
import { experience } from '~/data/portfolio'
</script>

<template>
  <BandSection id="experience" tone="cherry" edge>
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">Quest log</p>
        <h2>Experience</h2>
      </div>
      <div class="quests">
        <article v-for="job in experience" :key="job.org" class="quest px" :style="job.current ? { '--bc': 'var(--bone)' } : undefined">
          <div class="quest-top">
            <span class="when">{{ job.period }}</span>
            <span v-if="job.current" class="badge">Active</span>
          </div>
          <h3>{{ job.role }}</h3>
          <p class="org">{{ job.org }}</p>
          <p>{{ job.summary }}</p>
        </article>
      </div>
    </div>
  </BandSection>
</template>
