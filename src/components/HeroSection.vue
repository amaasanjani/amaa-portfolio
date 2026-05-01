<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { profile } from '@/data/profile.js'

defineEmits(['go'])

const stage = ref(null)
const card = ref(null)

let ctx

onMounted(() => {
  const el = card.value
  const wrap = stage.value
  if (!el || !wrap) return

  const handle = (e) => {
    const r = wrap.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.to(el, {
      rotateY: px * -22,
      rotateX: py * 18,
      duration: 0.45,
      ease: 'power3.out',
    })
  }
  const leave = () => {
    gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' })
  }

  wrap.addEventListener('mousemove', handle)
  wrap.addEventListener('mouseleave', leave)

  ctx = () => {
    wrap.removeEventListener('mousemove', handle)
    wrap.removeEventListener('mouseleave', leave)
  }
})

onUnmounted(() => ctx?.())
</script>

<template>
  <section
    id="top"
    class="relative flex min-h-[100dvh] items-center justify-center overflow-hidden"
  >
    <div class="absolute inset-0 z-0">
      <video
        class="h-full w-full object-cover opacity-[0.38]"
        autoplay
        muted
        loop
        playsinline
        poster="/images/section-bg.webp"
      >
        <!-- <source src="/images/section-bg6.mp4" type="video/mp4" /> -->
      </video>
      <div class="absolute inset-0 mesh-hero bg-grid-fade" />
      <div
        class="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/85 to-ink"
      />
    </div>

    <div
      ref="stage"
      class="perspective-dramatic relative z-10 mx-auto flex w-full max-w-6xl flex-col-reverse items-center gap-8 px-5 pb-24 pt-24 md:flex-row md:items-center md:justify-between md:gap-12 md:pb-0 lg:pt-16"
    >
      <div class="max-w-xl space-y-5 md:pt-2 lg:space-y-6">
        <div class="reveal-hero flex flex-wrap items-center gap-2">
          <span
            class="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/75 backdrop-blur-md"
            >{{ profile.title }}</span
          >
          <span
            class="rounded-full border border-sakura/25 bg-sakura/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-sakura-glow backdrop-blur-md"
            >NIBM</span
          >
        </div>
        <h1
          class="reveal-hero font-display text-6xl leading-[0.9] text-white sm:text-7xl md:text-7xl lg:text-8xl"
        >
          AMAA
          <span
            class="block bg-gradient-to-br from-sakura-glow via-sakura to-blade bg-clip-text text-transparent sm:text-7xl md:text-8xl lg:text-[7.5rem]"
            >SANJANI</span
          >
        </h1>
        <p
          class="reveal-hero font-heading text-lg font-medium tracking-tight text-white/90 md:text-xl"
        >
          {{ profile.headline }}
        </p>
        <p class="reveal-hero max-w-lg font-body text-base leading-relaxed text-white/60 md:text-[17px]">
          {{ profile.summary }}
        </p>
        <div class="reveal-hero flex flex-wrap gap-2">
          <span
            class="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-white/55"
            >{{ profile.location.split(',').slice(-2).join(',').trim() }}</span
          >
          <span
            class="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-white/55"
            >{{ profile.languages.join(' · ') }}</span
          >
        </div>
        <div class="reveal-hero flex flex-wrap items-center gap-3">
          <a
            :href="profile.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-white/85 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1]"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
            GitHub
          </a>
          <a
            :href="profile.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-white/85 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.1]"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
            LinkedIn
          </a>
          <a
            v-if="profile.portfolioSite"
            :href="profile.portfolioSite"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full border border-sakura/30 bg-sakura/10 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-sakura-glow backdrop-blur-md transition hover:bg-sakura/20"
          >
            Legacy site
          </a>
        </div>
        <div class="reveal-hero flex flex-wrap gap-4 pt-2">
          <button
            type="button"
            class="inline-flex items-center justify-center rounded-full border border-sakura/45 bg-gradient-to-r from-sakura-dim/40 to-blade/30 px-8 py-3 font-body text-sm font-semibold uppercase tracking-widest text-white shadow-[0_0_50px_rgba(244,114,182,0.2)] transition hover:brightness-110"
            @click="$emit('go', 'work')"
          >
            View work
          </button>
          <a
            href="/pdf/amaa_cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-8 py-3 font-body text-sm font-semibold uppercase tracking-widest text-white/90 backdrop-blur-sm transition hover:border-white/35"
          >
            Download CV
          </a>
        </div>
      </div>

      <div class="flex w-full max-w-md flex-1 items-center justify-center lg:max-w-none">
        <div
          ref="card"
          class="preserve-3d relative aspect-[4/5] w-full max-w-[16rem] cursor-default sm:max-w-[18rem] md:max-w-[20rem] lg:max-w-[22rem]"
        >
          <div
            class="absolute -inset-3 rounded-[1.35rem] bg-gradient-to-br from-blade/35 via-sakura-dim/25 to-transparent blur-2xl"
          />
          <div
            class="glass-panel relative h-full overflow-hidden rounded-[1.25rem] ring-1 ring-white/10"
          >
            <img
              src="/images/me.png"
              :alt="profile.displayName"
              class="h-full w-full object-cover object-top"
              width="800"
              height="1000"
              fetchpriority="high"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-90"
            />
            <div
              class="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-ink/40 px-4 py-3 md:p-5 backdrop-blur-md"
            >
              <p class="font-heading text-xs sm:text-sm font-semibold text-white">{{ profile.fullName }}</p>
              <p class="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-sakura-glow/90">
                NIBM · Information System Management
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="pointer-events-none absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 opacity-70 md:bottom-8 md:gap-2"
      aria-hidden="true"
    >
      <span class="font-mono text-[9px] uppercase tracking-[0.4em] text-white/50 md:text-[10px]">Scroll</span>
      <span class="h-6 w-px bg-gradient-to-b from-sakura to-transparent md:h-10" />
    </div>
  </section>
</template>
