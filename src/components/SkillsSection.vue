<script setup>
import { skillClusters } from '@/data/profile.js'
</script>

<template>
  <section id="skills" class="relative border-t border-white/5 py-16 md:py-32">
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_20%,rgba(244,114,182,0.07),transparent)]"
    />
    <div class="relative mx-auto max-w-6xl px-5">
      <div class="mb-10 max-w-2xl space-y-4 md:mb-14">
        <p class="font-mono text-xs uppercase tracking-[0.35em] text-sakura-glow">03 — Stack</p>
        <h2 class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          Skills
        </h2>
        <p class="font-body text-base text-white/55 md:text-lg">
          Frontend, backend, languages, and collaboration — mapped to what I list professionally.
        </p>
      </div>

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(b, i) in skillClusters"
          :key="b.title"
          class="skill-card group relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5"
        >
          <div
            class="glass-panel absolute inset-0 rounded-2xl ring-1 ring-white/10 transition group-hover:ring-sakura/25"
          />
          <div class="relative">
            <h3 class="font-heading text-xl font-semibold tracking-tight text-white">{{ b.title }}</h3>
            <ul class="mt-4 space-y-2 font-mono text-xs leading-relaxed text-white/65">
              <li v-for="t in b.items" :key="t">{{ t }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skill-card {
  transform: translateZ(0);
}
</style>
