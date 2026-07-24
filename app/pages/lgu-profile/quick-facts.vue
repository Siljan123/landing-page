<script setup lang="ts">
import { BarChart3, Map, Users, Globe, Building2 } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const stats = [
  { label: 'Total Population', value: '78,450', detail: '2025 Census Estimate' },
  { label: 'Land Area', value: '142.5 km²', detail: 'Total Municipal Territory' },
  { label: 'Barangays', value: '24', detail: 'Urban & Rural Barangays' },
  { label: 'Zip Code', value: '8501', detail: 'Postal Designation' }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/lguProfile" class="hover:underline">LGU Profile</NuxtLink>
          <span>/</span>
          <span>Quick Facts & Demographics</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <BarChart3 class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Quick Facts & Demographics</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Statistical profile, geographic details, and demographic breakdown of the Municipality of San Francisco.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-8">
      <!-- Key Statistics -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="stat in stats" :key="stat.label" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{{ stat.label }}</p>
          <p class="mt-2 text-3xl font-extrabold text-blue-600 dark:text-blue-400">{{ stat.value }}</p>
          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ stat.detail }}</p>
        </div>
      </div>

      <!-- Detailed Breakdown -->
      <div class="grid gap-6 md:grid-cols-2">
        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Users class="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Demographic Overview
          </h2>
          <ul class="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li class="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span>Population Growth Rate</span>
              <span class="font-semibold text-slate-900 dark:text-white">1.8% annually</span>
            </li>
            <li class="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span>Median Age</span>
              <span class="font-semibold text-slate-900 dark:text-white">26.4 years</span>
            </li>
            <li class="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span>Literacy Rate</span>
              <span class="font-semibold text-slate-900 dark:text-white">98.2%</span>
            </li>
            <li class="flex justify-between pb-2">
              <span>Primary Languages</span>
              <span class="font-semibold text-slate-900 dark:text-white">Cebuano, Tagalog, English</span>
            </li>
          </ul>
        </div>

        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Map class="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Geography & Climate
          </h2>
          <ul class="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li class="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span>Topography</span>
              <span class="font-semibold text-slate-900 dark:text-white">Coastal & Rolling Hills</span>
            </li>
            <li class="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span>Climate Type</span>
              <span class="font-semibold text-slate-900 dark:text-white">Tropical Monsoonal</span>
            </li>
            <li class="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span>Average Temperature</span>
              <span class="font-semibold text-slate-900 dark:text-white">27°C - 32°C</span>
            </li>
            <li class="flex justify-between pb-2">
              <span>Primary Industries</span>
              <span class="font-semibold text-slate-900 dark:text-white">Agriculture, Fisheries, Trade</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
