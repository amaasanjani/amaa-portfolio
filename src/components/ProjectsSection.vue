<script setup>
import { showcaseVideos } from '@/data/projects.js'
</script>

<template>
  <section id="work" class="relative border-t border-white/5 py-16 md:py-32">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl space-y-4">
          <p class="font-mono text-xs uppercase tracking-[0.35em] text-sakura-glow">04 — Work</p>
          <h2 class="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Project Showcase
          </h2>
          <p class="font-body text-base text-white/55 md:text-lg">
            Details of projects matching my CV — live demos open in a new tab when available.
          </p>
        </div>
      </div>

      <div class="grid gap-8 md:grid-cols-2">
        <article
          v-for="(p, i) in showcaseVideos"
          :key="p.title"
          class="project-tile group relative"
          :data-index="i"
        >
          <div
            class="preserve-3d relative overflow-hidden rounded-2xl bg-ink-100 shadow-2xl ring-1 ring-white/10 p-6 md:p-8 flex flex-col gap-3 min-h-[12rem]"
          >
            <p class="font-mono text-[10px] uppercase tracking-[0.3em] text-sakura-glow/90">
              {{ p.tag }}
            </p>
            <h3 class="font-heading text-xl font-semibold text-white sm:text-2xl md:text-3xl">{{ p.title }}</h3>
            <p class="font-body text-sm leading-relaxed text-white/55">{{ p.blurb }}</p>
            <a
              v-if="p.demo"
              :href="p.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-widest text-sakura-glow transition hover:text-white mt-auto"
            >
              Live demo
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
