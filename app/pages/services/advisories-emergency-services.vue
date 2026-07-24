<script setup lang="ts">
import { ShieldAlert, PhoneCall, Radio, Flame, Shield, Activity } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const hotlines = [
  { service: 'MDRRMO Rescue Operations', number: '911 / +63 (085) 999-0001', availability: '24/7 Response Unit' },
  { service: 'Municipal Police Station', number: '+63 (085) 999-0002', availability: '24/7 Police Assistance' },
  { service: 'Bureau of Fire Protection (BFP)', number: '+63 (085) 999-0003', availability: '24/7 Fire Emergency' },
  { service: 'Municipal Health Clinic Emergency', number: '+63 (085) 999-0004', availability: '24/7 Ambulance Dispatch' }
]

const advisories = [
  { title: 'Weather Advisory: Low Pressure Area Monitoring', date: 'Today, 08:00 AM', desc: 'MDRRMO advises coastal barangays to monitor tidal updates. Small seacrafts cautioned against venturing into open sea.' },
  { title: 'Scheduled Power Interruption Notice', date: 'Tomorrow, 06:00 AM - 05:00 PM', desc: 'Annual preventive maintenance of transmission lines affecting Poblacion barangays.' }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-red-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/services" class="hover:underline">Services</NuxtLink>
          <span>/</span>
          <span>Advisories & Emergency Services</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <ShieldAlert class="h-8 w-8 text-red-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Advisories & Emergency Services</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          24/7 emergency dispatch hotlines, disaster preparedness notices, and municipal public safety updates.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-8">
      <!-- Hotlines Grid -->
      <div>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <PhoneCall class="h-5 w-5 text-red-600 dark:text-red-400" />
          24/7 Emergency Hotlines
        </h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="h in hotlines" :key="h.service" class="rounded-xl border border-red-200 dark:border-red-950 bg-red-50/50 dark:bg-red-950/20 p-5 shadow-sm">
            <p class="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">{{ h.availability }}</p>
            <h3 class="text-base font-bold text-slate-900 dark:text-white mt-1">{{ h.service }}</h3>
            <p class="text-sm font-extrabold text-red-700 dark:text-red-300 mt-2">{{ h.number }}</p>
          </div>
        </div>
      </div>

      <!-- Public Advisories -->
      <div>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Radio class="h-5 w-5 text-blue-600 dark:text-blue-400" />
          Latest Public Advisories
        </h2>
        <div class="space-y-4">
          <div v-for="adv in advisories" :key="adv.title" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">{{ adv.date }}</span>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-1 mb-2">{{ adv.title }}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{{ adv.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
