<script setup>
import { nextTick, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SakuraField from './components/SakuraField.vue'
import SiteNav from './components/SiteNav.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import JourneySection from './components/JourneySection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import ContactSection from './components/ContactSection.vue'
function scrollToSection(id) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'auto' })
}

onMounted(async () => {
  await nextTick()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  gsap.from('.reveal-hero', {
    y: 56,
    opacity: 0,
    duration: reduce ? 0 : 1,
    stagger: reduce ? 0 : 0.12,
    ease: 'power3.out',
    delay: reduce ? 0 : 0.2,
  })

  gsap.from('.about-visual', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 78%',
      toggleActions: 'play none none reverse',
    },
    x: -50,
    opacity: 0,
    rotateY: 12,
    duration: reduce ? 0 : 1,
    ease: 'power3.out',
  })

  gsap.from('.about-copy', {
    scrollTrigger: {
      trigger: '#about',
      start: 'top 78%',
      toggleActions: 'play none none reverse',
    },
    x: 50,
    opacity: 0,
    duration: reduce ? 0 : 1,
    ease: 'power3.out',
  })

  gsap.utils.toArray('.timeline-milestone').forEach((row, i) => {
    gsap.from(row, {
      scrollTrigger: {
        trigger: row,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
      x: -24,
      opacity: 0,
      duration: reduce ? 0 : 0.65,
      delay: reduce ? 0 : i * 0.06,
      ease: 'power3.out',
    })
  })

  gsap.utils.toArray('.skill-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
      y: 60,
      opacity: 0,
      rotateX: reduce ? 0 : 8,
      duration: reduce ? 0 : 0.75,
      delay: reduce ? 0 : i * 0.05,
      ease: 'power3.out',
    })
  })

  gsap.utils.toArray('.project-tile').forEach((tile) => {
    const inner = tile.querySelector('.preserve-3d')
    gsap.from(tile, {
      scrollTrigger: {
        trigger: tile,
        start: 'top 90%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      opacity: 0,
      scale: 0.96,
      duration: reduce ? 0 : 0.85,
      ease: 'power3.out',
    })

    if (!inner || reduce) return

    tile.addEventListener('mousemove', (e) => {
      const r = tile.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      gsap.to(inner, {
        rotateY: px * -10,
        rotateX: py * 8,
        duration: 0.35,
        ease: 'power2.out',
        transformPerspective: 900,
      })
    })
    tile.addEventListener('mouseleave', () => {
      gsap.to(inner, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.6)',
      })
    })
  })

  gsap.from('.contact-piece', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
    y: 40,
    opacity: 0,
    stagger: 0.08,
    duration: reduce ? 0 : 0.8,
    ease: 'power3.out',
  })

  ScrollTrigger.refresh()
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
})
</script>

<template>
  <div class="relative min-h-screen bg-ink">
    <div
      class="pointer-events-none fixed inset-0 z-0 bg-[url('/images/section-bg2.avif')] bg-cover bg-center opacity-[0.07] mix-blend-screen"
    />
    <SakuraField />
    <SiteNav />

    <main class="relative z-10">
      <HeroSection @go="scrollToSection" />
      <AboutSection />
      <JourneySection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>

    <footer class="relative z-10 border-t border-white/10 py-12 text-center">
      <p class="font-heading text-sm font-semibold text-white/90">Amaa Sanjani Jayasingha</p>
      <p class="mt-2 font-mono text-[10px] uppercase tracking-[0.35em] text-white/35">
        Information System Management Undergraduate · {{ new Date().getFullYear() }}
      </p>
    </footer>
  </div>
</template>
