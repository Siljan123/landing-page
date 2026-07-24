<script setup lang="ts">
import { UtensilsCrossed, Hotel, Coffee, Star } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const places = [
  { name: 'San Francisco Beach Resort & Villas', category: 'Accommodation', rating: '4.8 Stars', location: 'Coastal Road, Brgy. San Isidro' },
  { name: 'Municipal Eco-Lodge', category: 'Accommodation', rating: '4.5 Stars', location: 'Upland Nature Reserve Zone' },
  { name: 'Seaside Seafood Grill & Restaurant', category: 'Dining & Food', rating: '4.9 Stars', location: 'Port Area Promenade' },
  { name: 'Heritage Café & Local Delicacies', category: 'Dining & Food', rating: '4.7 Stars', location: 'Town Plaza Boulevard' }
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
          <span>Where to Stay & Eat</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <UtensilsCrossed class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Where to Stay & Eat</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Accredited hotels, beachfront resorts, local dining spots, and regional food hubs.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="p in places" :key="p.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <div class="flex justify-between items-start mb-2">
            <span class="rounded font-bold text-xs bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2.5 py-1">
              {{ p.category }}
            </span>
            <span class="flex items-center gap-1 text-xs font-semibold text-amber-500">
              <Star class="h-3.5 w-3.5 fill-current" />
              {{ p.rating }}
            </span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-2">{{ p.name }}</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">📍 {{ p.location }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
