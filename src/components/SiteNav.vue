<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const open = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 48
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))

const links = [
  { id: 'about', label: 'Profile' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

function go(id) {
  open.value = false
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'auto' })
}
</script>

<template>
  <header
    class="fixed left-0 right-0 top-0 z-50 transition-all duration-300"
    :class="open ? 'bg-transparent py-5' : (scrolled ? 'bg-ink/85 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.55)] backdrop-blur-md' : 'bg-transparent py-5')"
  >
    <div class="relative z-[60] mx-auto flex max-w-6xl items-center justify-between px-5">
      <button
        type="button"
        class="font-display text-2xl tracking-[0.2em] text-white md:text-3xl"
        @click="go('top')"
      >
        AS<span class="text-sakura">.</span>
      </button>

      <nav class="hidden items-center gap-6 lg:gap-8 xl:gap-10 md:flex" aria-label="Primary">
        <button
          v-for="l in links"
          :key="l.id"
          type="button"
          class="font-body text-sm font-medium uppercase tracking-widest text-white/70 transition hover:text-sakura-glow"
          @click="go(l.id)"
        >
          {{ l.label }}
        </button>
      </nav>

      <button
        type="button"
        class="group relative z-[60] flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 backdrop-blur-md transition-colors hover:bg-white/[0.08] active:scale-95 md:hidden"
        aria-label="Menu"
        @click="open = !open"
      >
        <span class="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 transition-colors group-hover:text-white">
          {{ open ? 'CLOSE' : 'SYS.MENU' }}
        </span>
        <div class="flex w-[20px] flex-col items-end justify-center gap-[4px]">
          <span 
            class="h-[2px] w-full rounded-full bg-white/90 transition-all duration-300 ease-out"
            :class="open ? 'translate-y-[6px] rotate-45' : ''"
          />
          <span 
            class="h-[2px] w-[12px] rounded-full bg-white/90 transition-all duration-300 ease-out"
            :class="open ? 'scale-x-0 opacity-0' : ''"
          />
          <span 
            class="h-[2px] w-full rounded-full bg-white/90 transition-all duration-300 ease-out"
            :class="open ? '-translate-y-[6px] -rotate-45' : ''"
          />
        </div>
      </button>
    </div>

    <Transition
      enter-active-class="transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      enter-from-class="opacity-0 translate-y-8 blur-sm scale-110"
      enter-to-class="opacity-100 translate-y-0 blur-0 scale-100"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0 blur-0 scale-100"
      leave-to-class="opacity-0 translate-y-8 blur-sm scale-105"
    >
      <div
        v-show="open"
        class="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col items-center justify-center bg-ink/98 px-6 backdrop-blur-3xl md:hidden"
      >
        <div class="absolute inset-0 bg-gradient-to-b from-sakura/5 via-transparent to-transparent opacity-50" />
        
        <div class="relative z-10 flex w-full flex-col items-center gap-6">
          <button
            v-for="(l, i) in links"
            :key="'m-' + l.id"
            type="button"
            class="group relative font-display text-2xl uppercase tracking-[0.2em] text-white/40 transition-all duration-300 hover:scale-110 hover:text-white active:scale-95"
            @click="go(l.id)"
          >
            <!-- Decorative accent block -->
            <span class="absolute -left-6 top-1/2 h-1.5 w-1.5 -translate-y-1/2 scale-0 bg-sakura transition-transform duration-300 group-hover:scale-100" />
            {{ l.label }}
          </button>
          
          <div class="mt-8 flex flex-col items-center gap-8">
            <span class="h-px w-16 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <a 
              href="/pdf/amaa_cv.pdf" 
              target="_blank" 
              class="rounded-full border border-white/20 bg-white/[0.03] px-8 py-3.5 font-mono text-[10px] uppercase tracking-[0.3em] text-white transition hover:bg-white/10 active:scale-95"
            >
              Resume File
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
