<template>
  <BandSection id="hero" tone="dark" class="hero">
    <div class="wrap hero-grid">
      <div>
        <ul class="hud" aria-label="Profile">
          <li>Class <b>Frontend Dev</b></li>
          <li>Base <b>Cairo, EG</b></li>
        </ul>
        <h1>
          <span><em>Code</em> is my canvas,</span>
          <span><em>creativity</em> is my brush,</span>
          <span>and every <em>pixel</em> is art<i class="caret" aria-hidden="true" /></span>
        </h1>
        <p class="intro">
          Hi, I'm <b>Zyad Wael</b>, a software developer from Cairo. I build fast, accessible interfaces with
          <b>Vue, Nuxt and TypeScript</b>, and care as much about how they look as how they run.
        </p>
        <div class="btn-row">
          <a class="btn" href="#projects">See my work</a>
          <a class="btn ghost" href="#contact">Say hello</a>
        </div>
      </div>
      <PixelAvatar />
    </div>
  </BandSection>
</template>
