<script setup>
import { profile } from '@/data/profile.js'
</script>

<template>
  <section id="about" class="relative border-t border-white/5 py-16 md:py-32">
    <div class="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-center md:gap-16">
      <div class="about-visual relative">
        <div
          class="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-gradient-to-br from-blade/30 to-sakura/20 blur-3xl md:h-48 md:w-48"
        />
        <div class="glass-panel relative overflow-hidden rounded-2xl ring-1 ring-white/10">
          <img
            src="/images/about-me.jpg"
            alt="About Amaa Sanjani"
            class="aspect-[4/3] w-full object-cover"
            width="960"
            height="720"
            loading="lazy"
          />
          <div
            class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/55 via-transparent to-sakura-dim/15"
          />
        </div>
      </div>

      <div class="about-copy space-y-6">
        <p class="font-mono text-xs uppercase tracking-[0.35em] text-sakura-glow">01 — Profile</p>
        <h2 class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          Systems-first mindset.
        </h2>
        <p class="font-body text-base leading-relaxed text-white/70 md:text-lg">
          {{ profile.summary }}
        </p>
        <div class="grid gap-3">
          <div class="glass-panel rounded-xl p-4">
            <p class="font-mono text-[10px] uppercase tracking-widest text-white/45">Languages</p>
            <p class="mt-2 font-heading text-xl font-semibold text-white">
              {{ profile.languages.join(' · ') }}
            </p>
            <p class="mt-3 font-mono text-[11px] leading-relaxed text-white/45">
              {{ profile.location }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
