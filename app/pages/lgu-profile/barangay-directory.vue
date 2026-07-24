<script setup lang="ts">
import { MapPin, Phone, Mail, User } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const barangays = [
  { name: 'Poblacion I', captain: 'Hon. Juan Dela Cruz', contact: '+63 (085) 123-4561', location: 'Urban Zone' },
  { name: 'Poblacion II', captain: 'Hon. Maria Santos', contact: '+63 (085) 123-4562', location: 'Urban Zone' },
  { name: 'San Isidro', captain: 'Hon. Roberto Garcia', contact: '+63 (085) 123-4563', location: 'Coastal Zone' },
  { name: 'San Jose', captain: 'Hon. Elena Reyes', contact: '+63 (085) 123-4564', location: 'Inland Zone' },
  { name: 'Santa Cruz', captain: 'Hon. Antonio Luna', contact: '+63 (085) 123-4565', location: 'Upland Zone' },
  { name: 'Santo Niño', captain: 'Hon. Teresa Mendoza', contact: '+63 (085) 123-4566', location: 'Coastal Zone' }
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
          <span>Barangay Directory</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <MapPin class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Barangay Directory</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Official directory of component barangays, Barangay Captains, and local hall contact points.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24">
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="bgy in barangays" :key="bgy.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <div class="flex justify-between items-start mb-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Brgy. {{ bgy.name }}</h2>
            <span class="rounded-full bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              {{ bgy.location }}
            </span>
          </div>
          <div class="space-y-2 text-xs text-slate-600 dark:text-slate-300 mt-4">
            <div class="flex items-center gap-2">
              <User class="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span><strong>Punong Barangay:</strong> {{ bgy.captain }}</span>
            </div>
            <div class="flex items-center gap-2">
              <Phone class="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span><strong>Hotline:</strong> {{ bgy.contact }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
