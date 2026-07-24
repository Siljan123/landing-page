<script setup lang="ts">
import { Sparkles, Calendar, Music, MapPin } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const events = [
  { name: 'San Francisco Town Fiesta', month: 'October 4', description: 'Grand patronal festival featuring street dancing, cultural parades, and agro-industrial fair.' },
  { name: 'Agri-Aqua Eco Festival', month: 'May 15-20', description: 'Celebration of local coastal and agricultural harvests with culinary competitions.' },
  { name: 'Founding Anniversary Week', month: 'July 10-15', description: 'Commemorative programs, sports tournaments, civic parades, and municipal fireworks.' }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/tourism" class="hover:underline">Tourism</NuxtLink>
          <span>/</span>
          <span>Festival & Events</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Sparkles class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Festival & Events</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Annual cultural celebrations, municipal festivals, and community traditions.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-3">
        <div v-for="e in events" :key="e.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <div class="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 mb-2">
            <Calendar class="h-4 w-4" />
            <span>{{ e.month }}</span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{{ e.name }}</h3>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{{ e.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
