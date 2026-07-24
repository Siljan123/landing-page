<script setup lang="ts">
import { BookOpen, Clock, FileText, CheckCircle } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const services = [
  { office: 'Office of the Building Official', service: 'Application for Building Permit', time: '3 Working Days', fee: 'Varies per Plan Schedule' },
  { office: 'Business Permit & Licensing Office', service: 'New Business Permit Application', time: '1 Working Day (BOSS)', fee: 'Based on Local Tax Code' },
  { office: 'Local Civil Registrar', service: 'Issuance of Birth Certificate Certified Copy', time: '15 Minutes', fee: '₱100.00 per Copy' },
  { office: 'Municipal Treasury Office', service: 'Payment of Real Property Tax (RPT)', time: '10 Minutes', fee: 'Based on Tax Assessment' }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/goodGovernance" class="hover:underline">Good Governance</NuxtLink>
          <span>/</span>
          <span>Citizen's Charter</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <BookOpen class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Citizen's Charter</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Service standards, processing timelines, fee structures, and procedural guidelines for all municipal frontline services (RA 11032).
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="s in services" :key="s.service" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <span class="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{{ s.office }}</span>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-1 mb-4">{{ s.service }}</h3>
          <div class="space-y-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3">
            <div class="flex items-center justify-between">
              <span class="flex items-center gap-1.5"><Clock class="h-4 w-4 text-blue-500" /> Turnaround Time:</span>
              <strong class="text-slate-900 dark:text-white">{{ s.time }}</strong>
            </div>
            <div class="flex items-center justify-between">
              <span class="flex items-center gap-1.5"><FileText class="h-4 w-4 text-blue-500" /> Required Fees:</span>
              <strong class="text-slate-900 dark:text-white">{{ s.fee }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
