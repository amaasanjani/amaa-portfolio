<script setup>
import { milestones } from '@/data/profile.js'
</script>

<template>
  <section id="journey" class="relative border-t border-white/5 py-16 md:py-32">
    <div
      class="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-sakura/40 to-transparent"
    />
    <div class="relative mx-auto max-w-6xl px-5">
      <div class="mb-10 max-w-2xl space-y-4 md:mb-14">
        <p class="font-mono text-xs uppercase tracking-[0.35em] text-sakura-glow">02 — Journey</p>
        <h2 class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          Experience & education
        </h2>
        <p class="font-body text-base text-white/55 md:text-lg">
          Internship-first, then the academic path — aligned with my CV.
        </p>
      </div>

      <div class="flex flex-col gap-0">
        <div
          v-for="(m, i) in milestones"
          :key="i"
          class="timeline-milestone flex gap-5 md:gap-8"
        >
          <div class="flex w-8 shrink-0 flex-col items-center md:w-10">
            <span
              class="mt-2 h-3 w-3 shrink-0 rounded-full border-2 border-sakura bg-ink shadow-[0_0_18px_rgba(244,114,182,0.45)]"
              aria-hidden="true"
            />
            <span
              v-if="i < milestones.length - 1"
              class="min-h-[2rem] w-px flex-1 bg-gradient-to-b from-white/25 to-white/5"
              aria-hidden="true"
            />
          </div>
          <article
            class="glass-panel mb-8 flex-1 rounded-2xl p-6 transition duration-300 hover:border-white/20 md:mb-10"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="font-heading text-xl font-semibold text-white md:text-2xl">{{ m.title }}</h3>
              <span
                class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/50"
                >{{ m.range }}</span
              >
            </div>
            <p class="mt-1 font-mono text-xs text-sakura-glow/90">{{ m.place }}</p>
            <p class="mt-3 font-body text-sm leading-relaxed text-white/60">{{ m.detail }}</p>
            <span
              v-if="m.kind === 'work'"
              class="mt-4 inline-flex rounded-md border border-blade/30 bg-blade/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-blade"
              >Work</span
            >
            <span
              v-else
              class="mt-4 inline-flex rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white/45"
              >Education</span
            >
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
