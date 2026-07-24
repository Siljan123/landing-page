<script setup lang="ts">
import { TrendingUp, Landmark, Award, BarChart } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const sectors = [
  { name: 'Eco-Tourism & Hospitality', potential: 'High', desc: 'Beach resorts, adventure tourism infrastructure, eco-lodges, and culinary centers.' },
  { name: 'Agro-Industrial Processing', potential: 'Very High', desc: 'Coconut processing facilities, cold storage hubs, seafood canning, and organic farming.' },
  { name: 'Commercial Trade & Real Estate', potential: 'High', desc: 'Retail shopping complexes, logistics hubs, and residential subdivision developments.' },
  { name: 'Renewable Energy & Utilities', potential: 'High', desc: 'Solar power generation farms and sustainable municipal water distribution networks.' }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/business" class="hover:underline">Business</NuxtLink>
          <span>/</span>
          <span>Investment Profile</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <TrendingUp class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Investment Profile</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Economic growth drivers, priority investment areas, and local municipal incentives code.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="s in sectors" :key="s.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <div class="flex justify-between items-start mb-2">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ s.name }}</h3>
            <span class="rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 text-xs font-extrabold">
              {{ s.potential }} Growth
            </span>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
