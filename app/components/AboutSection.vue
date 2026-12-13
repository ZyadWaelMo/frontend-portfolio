<script setup lang="ts">
import { stats } from '~/data/portfolio'
</script>

<template>
  <BandSection id="about" tone="cherry" edge>
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">Hello, world</p>
        <h2>About me</h2>
      </div>
      <div class="about-grid">
        <div>
          <p>
            I'm a software developer from Cairo. I studied Computer Science at Ain Shams University and now build web
            applications with Vue, Nuxt, TypeScript and Tailwind CSS at 34ML Software House.
          </p>
          <p>
            My work is about responsive, accessible and search-friendly interfaces, backed by solid fundamentals in data
            structures, algorithms and database systems.
          </p>
          <p>
            Before that I trained in React, Node.js and Docker with the Digital Egypt Pioneers Initiative, and annotated
            image, video and LiDAR data for computer vision. My graduation project used Faster R-CNN and YOLOv8 to spot
            plant diseases.
          </p>
        </div>
        <aside class="card-stats px" aria-label="Profile">
          <h3>Profile</h3>
          <dl>
            <div v-for="row in stats" :key="row.label" class="row">
              <dt>{{ row.label }}</dt>
              <dd>
                <span v-if="row.pips" class="pips" aria-hidden="true">
                  <i v-for="n in 5" :key="n" :class="{ off: n > row.pips }" />
                </span>
                {{ row.value }}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </BandSection>
</template>
