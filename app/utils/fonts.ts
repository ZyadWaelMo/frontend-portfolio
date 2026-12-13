/** Resolves once the pixel fonts are ready, or after `timeout` ms so effects never wait forever. */
export function fontsReady(timeout = 2500): Promise<void> {
  const fonts = document.fonts
  const loads = fonts
    ? Promise.all([fonts.load('16px "Press Start 2P"'), fonts.load('700 20px "Pixelify Sans"')]).then(() => undefined)
    : Promise.resolve()
  return Promise.race([loads.catch(() => undefined), new Promise<void>((resolve) => setTimeout(resolve, timeout))])
}

export function prefersReducedMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches
}
