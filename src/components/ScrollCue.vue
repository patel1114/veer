<script setup>
/* "There's more below" cue for the first screen.
   Visitors landing on the hero only see the Chief Minister drawing and
   can take it for the whole site. This pill sits at the bottom of the
   screen on every device, wherever the fold happens to fall, until the
   visitor starts scrolling. Once they have really scrolled, it stays
   gone for the rest of the visit. */
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { ui } from '../stores/ui'

const ready = ref(false) // waits for the hero intro to settle first
const atTop = ref(true)
const seen = ref(false) // scrolled for real → never show it again
let timer

const show = computed(() => ready.value && atTop.value && !seen.value && !ui.viewer.open)

const onScroll = () => {
  const y = window.scrollY
  atTop.value = y < 40
  if (y > window.innerHeight * 0.5) seen.value = true
}

const arm = () => {
  clearTimeout(timer)
  timer = setTimeout(() => (ready.value = true), 1600)
}

watch(
  () => ui.introDone,
  (v) => v && arm(),
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  if (ui.introDone) arm()
})

onUnmounted(() => {
  clearTimeout(timer)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="scroll-cue" :class="{ show }">
    <a href="#statement" class="scroll-cue-btn" :tabindex="show ? 0 : -1" :aria-hidden="!show">
      <span class="scroll-cue-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
          <path
            d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <span>Scroll to see more</span>
    </a>
  </div>
</template>

<style scoped>
.scroll-cue {
  position: fixed;
  z-index: 80;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  padding: 0 16px calc(clamp(16px, 3vh, 28px) + env(safe-area-inset-bottom, 0px));
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.6s var(--ease-out);
}

.scroll-cue.show {
  opacity: 1;
}

/* Phones: the fold cuts through the intro copy, so the screen's bottom
   edge fades into the page colour. The fade itself says "this goes on",
   and it gives the pill a clean backdrop instead of text behind it. */
@media (max-width: 900px) {
  .scroll-cue {
    padding-top: 110px;
    background: linear-gradient(
      to bottom,
      rgba(12, 12, 11, 0) 0%,
      rgba(12, 12, 11, 0.85) 55%,
      rgba(12, 12, 11, 0.96) 100%
    );
  }
}

.scroll-cue-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.4rem 1.05rem 0.4rem 0.4rem;
  border-radius: 999px;
  background: rgba(20, 20, 19, 0.92);
  backdrop-filter: blur(16px) saturate(1.3);
  -webkit-backdrop-filter: blur(16px) saturate(1.3);
  border: 1px solid rgba(243, 241, 236, 0.2);
  box-shadow: 0 18px 44px -18px rgba(0, 0, 0, 0.85);
  color: var(--paper-50);
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
  text-decoration: none;
  transform: translateY(16px);
  transition:
    transform 0.8s var(--ease-out),
    border-color 0.25s ease;
}

.scroll-cue.show .scroll-cue-btn {
  transform: none;
  pointer-events: auto;
}

/* Paper-white disc with a bobbing arrow: the part the eye catches. */
.scroll-cue-icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--paper-50);
  color: var(--graphite-950);
}

.scroll-cue-icon svg {
  animation: cue-bob 1.8s var(--ease-in-out) infinite;
}

@keyframes cue-bob {
  0%,
  100% {
    transform: translateY(-2px);
  }
  50% {
    transform: translateY(3px);
  }
}

@media (hover: hover) {
  .scroll-cue-btn:hover {
    border-color: rgba(243, 241, 236, 0.45);
  }
}

.scroll-cue-btn:focus-visible {
  outline: 2px solid var(--paper-50);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .scroll-cue {
    transition: opacity 0.3s ease;
  }
  .scroll-cue-btn {
    transform: none;
  }
  .scroll-cue-icon svg {
    animation: none;
  }
}
</style>
