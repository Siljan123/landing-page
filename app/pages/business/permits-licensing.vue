<script setup lang="ts">
import { FileCheck, Download, CheckSquare, Layers } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const permits = [
  { title: 'Mayor’s Business Permit (New & Renewal)', category: 'Commercial', time: '1-2 Days', requirement: 'Unified Application Form, DTI/SEC, Brgy Clearance, Sanitary Permit, Fire Safety Inspection Certificate' },
  { title: 'Building & Structural Permit', category: 'Construction', time: '3-5 Days', requirement: 'Complete Architectural Plans, Civil/Structural Computations, TCT/Land Title, Zoning Clearance' },
  { title: 'Locational & Zoning Clearance', category: 'Planning', time: '1 Day', requirement: 'Site Development Plan, Tax Declaration, Barangay Endorsement' },
  { title: 'Special Permit for Events & Signs', category: 'Regulatory', time: '1 Day', requirement: 'Event Proposal, Layout Specifications, Public Safety Clearance' }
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
          <span>Permits & Licensing</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <FileCheck class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Permits & Licensing</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Official regulatory guidelines, application checklists, and permit clearances.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="p in permits" :key="p.title" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <div class="flex justify-between items-start mb-2">
            <span class="rounded bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
              {{ p.category }}
            </span>
            <span class="text-xs text-slate-500 dark:text-slate-400">Processing: {{ p.time }}</span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-2 mb-3">{{ p.title }}</h3>
          <p class="text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
            <strong class="text-slate-800 dark:text-slate-200">Requirements:</strong> {{ p.requirement }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
