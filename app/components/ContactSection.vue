<script setup lang="ts">
import { profile, socials } from '~/data/portfolio'

type CopyKey = 'email' | 'phone'

const emailEl = ref<HTMLElement | null>(null)
const phoneEl = ref<HTMLElement | null>(null)
const labels = reactive<Record<CopyKey, string>>({ email: 'Copy', phone: 'Copy' })

async function copy(key: CopyKey) {
  const el = key === 'email' ? emailEl.value : phoneEl.value
  const text = el?.textContent?.trim() ?? ''
  let copied = false
  try {
    await navigator.clipboard.writeText(text)
    copied = true
  } catch {
    // Some in-app browsers refuse clipboard access; select the text so it can be copied by hand.
  }
  if (!copied && el) {
    const range = document.createRange()
    range.selectNodeContents(el)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
  }
  labels[key] = copied ? 'Copied' : 'Selected'
  setTimeout(() => {
    labels[key] = 'Copy'
  }, 1600)
}
</script>

<template>
  <BandSection id="contact" tone="dark" edge class="contact">
    <div class="wrap">
      <p class="eyebrow">Insert coin</p>
      <h2>Let's build <em>something</em> together.</h2>
      <div class="contact-grid">
        <div class="contact-card px">
          <div>
            <span class="k">Email</span>
            <span ref="emailEl" class="v">{{ profile.email }}</span>
          </div>
          <button class="btn small ghost" type="button" @click="copy('email')">{{ labels.email }}</button>
        </div>
        <div class="contact-card px">
          <div>
            <span class="k">Phone</span>
            <span ref="phoneEl" class="v">{{ profile.phone }}</span>
          </div>
          <button class="btn small ghost" type="button" @click="copy('phone')">{{ labels.phone }}</button>
        </div>
      </div>
      <div class="socials">
        <a class="btn" :href="`mailto:${profile.email}`">Press start</a>
        <a
          v-for="social in socials"
          :key="social.label"
          class="btn ghost"
          :href="social.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ social.label }}
        </a>
      </div>
      <footer>
        <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
        <span>Designed &amp; built by {{ profile.name }}</span>
      </footer>
    </div>
  </BandSection>
</template>
