<script setup lang="ts">
import { Compass, PhoneCall, Bus, ShieldAlert, FileText } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const items = [
  { title: 'Local Transportation Guide', details: 'Tricycle rates, jeepney routes, ferry terminal schedules, and van rental directories.' },
  { title: 'Tourism Assistance Desk', details: 'Located at Municipal Town Plaza. Open daily 8:00 AM - 5:00 PM.' },
  { title: 'Tourist Safety & Emergency Contacts', details: 'Municipal Police: 911 / Tourist Police Unit hotline available 24/7.' },
  { title: 'Visitor Guidelines & Codes', details: 'Environmental compliance standards, waste management rules, and marine sanctuary protocols.' }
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
          <span>Traveler's Toolkit</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Compass class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Traveler's Toolkit</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Essential travel information, emergency contacts, local transit guides, and visitor safety guidelines.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="item in items" :key="item.title" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{{ item.title }}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{{ item.details }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
