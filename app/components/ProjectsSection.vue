<script setup lang="ts">
import { projects } from '~/data/portfolio'
</script>

<template>
  <BandSection id="projects" tone="dark" edge>
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">Levels</p>
        <h2>Projects</h2>
      </div>
      <div class="proj-grid">
        <article v-for="project in projects" :key="project.title" :class="['proj', 'px', { wide: project.wide }]">
          <div class="proj-top">
            <PixelSprite :name="project.sprite" :cell="7" />
            <span class="kind">{{ project.kind }}</span>
          </div>
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <ul class="tags">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>
        </article>
      </div>
    </div>
  </BandSection>
</template>
