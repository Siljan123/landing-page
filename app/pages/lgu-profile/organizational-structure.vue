<script setup lang="ts">
import { Users, Building, ShieldCheck, FileCheck2 } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const departments = [
  { name: 'Office of the Municipal Mayor', head: 'Hon. Municipal Mayor', office: 'Executive Building, 2nd Floor' },
  { name: 'Office of the Vice Mayor & Sangguniang Bayan', head: 'Hon. Municipal Vice Mayor', office: 'Legislative Building' },
  { name: 'Municipal Planning & Development Office (MPDO)', head: 'Engr. Planning Officer', office: 'Main Building, Room 102' },
  { name: 'Municipal Budget & Treasury Office', head: 'Municipal Treasurer', office: 'Finance Wing, Ground Floor' },
  { name: 'Municipal Health Office (MHO)', head: 'Dr. Chief Health Officer', office: 'Municipal Health Center' },
  { name: 'Municipal Social Welfare & Development (MSWD)', head: 'MSWD Officer', office: 'Social Services Center' }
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
          <span>Organizational Structure</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Users class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Organizational Structure</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Executive and legislative leadership hierarchy, department heads, and municipal office directories.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-8">
      <!-- Hierarchy Summary -->
      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Governance Framework</h2>
        <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          The Local Government Unit operates under an executive-legislative system governed by the Local Government Code of the Philippines (RA 7160). Executive functions are led by the Municipal Mayor, while legislative measures and ordinances are enacted by the Sangguniang Bayan presided over by the Municipal Vice Mayor.
        </p>
      </div>

      <!-- Department Directory Grid -->
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="dept in departments" :key="dept.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
          <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mb-4">
            <Building class="h-5 w-5" />
          </div>
          <h3 class="text-base font-bold text-slate-900 dark:text-white mb-2">{{ dept.name }}</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 mb-1"><strong class="text-slate-700 dark:text-slate-300">Head:</strong> {{ dept.head }}</p>
          <p class="text-xs text-slate-500 dark:text-slate-400"><strong class="text-slate-700 dark:text-slate-300">Location:</strong> {{ dept.office }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
