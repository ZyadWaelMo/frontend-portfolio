<script setup lang="ts">
import { conceptSkills, toolSkills } from '~/data/portfolio'
</script>

<template>
  <BandSection id="skills" tone="dark" edge class="skills">
    <div class="wrap">
      <div class="sec-head sec-head-tight">
        <p class="eyebrow">Power-ups</p>
        <h2>Skills</h2>
        <p class="lede">Hover a row to pause it.</p>
      </div>
    </div>
    <div class="wrap wrap-full">
      <p class="marquee-label">Languages and tools</p>
      <div class="marquee">
        <div class="track">
          <!-- The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech. -->
          <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 ? 'true' : undefined">
            <li v-for="skill in toolSkills" :key="skill" class="chip">{{ skill }}</li>
          </ul>
        </div>
      </div>
      <p class="marquee-label">Concepts</p>
      <div class="marquee">
        <div class="track rev">
          <ul v-for="copy in 2" :key="copy" :aria-hidden="copy === 2 ? 'true' : undefined">
            <li v-for="skill in conceptSkills" :key="skill" class="big">{{ skill }}</li>
          </ul>
        </div>
      </div>
    </div>
  </BandSection>
</template>
