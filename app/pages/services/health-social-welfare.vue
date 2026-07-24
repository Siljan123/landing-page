<script setup lang="ts">
import { HeartPulse, Stethoscope, Heart, Users } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const services = [
  { name: 'Municipal Health Center Consultations', details: 'Free medical consultations, prenatal checkups, immunization, and diagnostic services.' },
  { name: 'Senior Citizens & PWD Assistance', details: 'ID registration, booklet distribution, cash incentives, and social welfare support programs.' },
  { name: 'Medical & Funeral Burial Financial Aid', details: 'Assistance in Individuals in Crisis Situations (AICS) under MSWD.' },
  { name: 'Nutrition & Child Care Programs', details: 'Supplemental feeding programs, day care centers, and maternal health education.' }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/services" class="hover:underline">Services</NuxtLink>
          <span>/</span>
          <span>Health & Social Welfare</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <HeartPulse class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Health & Social Welfare</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Community health programs, social assistance services, and support for vulnerable sectors.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="s in services" :key="s.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-2">{{ s.name }}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{{ s.details }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
