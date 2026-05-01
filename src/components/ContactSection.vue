<script setup>
import { cvHref } from '@/data/projects.js'
import { contactEmail } from '@/data/contact.js'
import { profile } from '@/data/profile.js'

const mailto = contactEmail ? `mailto:${contactEmail}` : null
</script>

<template>
  <section id="contact" class="relative border-t border-white/5 py-16 md:py-32">
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_100%,rgba(127,29,29,0.3),transparent)]"
    />
    <div class="relative mx-auto max-w-5xl px-5">
      <div class="text-center">
        <p class="contact-piece font-mono text-xs uppercase tracking-[0.35em] text-sakura-glow">
          05 — Contact
        </p>
        <h2 class="contact-piece mt-4 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          Let's build what's next.
        </h2>
        <p class="contact-piece mx-auto mt-4 max-w-2xl font-body text-base text-white/60 md:mt-5 md:text-lg">
          Open to internships and project collaborations. Let's get in touch!
        </p>
      </div>

      <div
        class="contact-piece mt-10 grid gap-4 sm:grid-cols-2 md:mt-12"
      >
        <a
          v-if="mailto"
          :href="mailto"
          class="glass-panel group flex flex-col rounded-2xl p-6 transition hover:border-sakura/35 hover:shadow-[0_0_40px_rgba(244,114,182,0.12)]"
        >
          <span class="font-mono text-[10px] uppercase tracking-widest text-white/45">Email</span>
          <span
            class="mt-3 break-all font-body text-sm font-medium text-white/90 group-hover:text-sakura-glow"
            >{{ contactEmail }}</span
          >
        </a>
        <div class="glass-panel flex flex-col rounded-2xl p-6">
          <span class="font-mono text-[10px] uppercase tracking-widest text-white/45">Location</span>
          <span class="mt-3 font-body text-sm leading-relaxed text-white/70">{{ profile.location }}</span>
        </div>
      </div>

      <div class="contact-piece mt-6 flex flex-wrap justify-center gap-3">
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest text-white/85 transition hover:border-white/30"
          >GitHub</a
        >
        <a
          :href="profile.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest text-white/85 transition hover:border-white/30"
          >LinkedIn</a
        >
        <a
          :href="profile.portfolioSite"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-sakura/25 bg-sakura/10 px-5 py-2.5 font-mono text-[11px] uppercase tracking-widest text-sakura-glow transition hover:bg-sakura/20"
          >GitHub Pages portfolio</a
        >
      </div>

      <div class="contact-piece mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          :href="cvHref()"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-w-[220px] items-center justify-center rounded-full border border-sakura/45 bg-gradient-to-r from-sakura-dim/35 to-blade/25 px-10 py-4 font-body text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_50px_rgba(244,114,182,0.15)] transition hover:brightness-110"
        >
          Open CV (PDF)
        </a>
      </div>
    </div>
  </section>
</template>
