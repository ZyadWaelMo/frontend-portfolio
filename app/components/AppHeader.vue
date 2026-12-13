<script setup lang="ts">
import { navLinks, profile } from '~/data/portfolio'

const { active, progress } = useScrollSpy(navLinks.map((l) => l.href.slice(1)))
</script>

<template>
  <header class="top">
    <div class="wrap top-in">
      <a class="logo" href="#hero" :aria-label="`${profile.name}, back to top`">
        <span class="logo-t">{{ profile.name }}</span>
      </a>
      <nav aria-label="Sections">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          :aria-current="active === link.href.slice(1) ? 'true' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>
    </div>
    <div class="hp" aria-hidden="true"><i :style="{ width: `${progress}%` }" /></div>
  </header>
</template>
