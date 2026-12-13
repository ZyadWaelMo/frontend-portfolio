<script setup lang="ts">
import { certificates, education, volunteering } from '~/data/portfolio'
</script>

<template>
  <BandSection id="education" tone="cherry" edge>
    <div class="wrap">
      <div class="sec-head">
        <p class="eyebrow">Achievements</p>
        <h2>Education and certificates</h2>
      </div>
      <div class="edu-grid">
        <div class="stack">
          <article class="panel px" style="--bc: var(--bone)">
            <span class="label">Education</span>
            <h3>{{ education.degree }}</h3>
            <p class="sub">{{ education.school }}</p>
            <p>{{ education.project }}</p>
            <span class="grade">{{ education.grade }}</span>
          </article>
          <article class="panel px">
            <span class="label">Volunteering</span>
            <h3>{{ volunteering.title }}</h3>
            <p>{{ volunteering.summary }}</p>
            <a class="link-sm" :href="volunteering.href" target="_blank" rel="noopener noreferrer">View certificate</a>
          </article>
        </div>
        <article class="panel px">
          <span class="label">Certifications</span>
          <ul class="certs">
            <li v-for="cert in certificates" :key="cert.title">
              <PixelSprite name="medal" :cell="5" />
              <div>
                <b>{{ cert.title }}</b>
                <span>{{ cert.issuer }}</span>
              </div>
              <a :href="cert.href" target="_blank" rel="noopener noreferrer" :aria-label="`View certificate: ${cert.title}`">View</a>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </BandSection>
</template>
