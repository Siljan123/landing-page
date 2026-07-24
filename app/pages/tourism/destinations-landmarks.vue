<script setup lang="ts">
import { MapPin, Sun, Waves, Mountain, Camera } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const destinations = [
  { name: 'San Francisco White Sand Beach', type: 'Coastal Marine Sanctuary', description: 'Crystal clear waters and fine white sand, ideal for swimming and snorkeling.' },
  { name: 'Mount View Peak Lookout', type: 'Eco-Park & Hiking Trail', description: 'Panoramic high-altitude views overlooking the entire municipality and bay.' },
  { name: 'Heritage Town Plaza & Church', type: 'Historical Monument', description: 'Centuries-old architectural landmark showcasing local Spanish-era heritage.' },
  { name: 'Mangrove Eco-Sanctuary', type: 'Protected Nature Reserve', description: 'Guided boardwalk tours through lush coastal mangrove ecosystems.' }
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
          <span>Destinations & Landmarks</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <MapPin class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Destinations & Landmarks</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Discover top eco-tourism attractions, natural wonders, and historic landmarks.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="dest in destinations" :key="dest.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <span class="rounded-full bg-blue-100 dark:bg-blue-950 px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
            {{ dest.type }}
          </span>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mt-3 mb-2">{{ dest.name }}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{{ dest.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
