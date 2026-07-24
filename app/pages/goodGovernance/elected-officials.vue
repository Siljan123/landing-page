<script setup lang="ts">
import { UserCheck, Award, Mail, Building } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const executive = [
  { name: 'Hon. Municipal Mayor', role: 'Municipal Mayor', term: '2025 - 2028', committee: 'Executive Head' },
  { name: 'Hon. Municipal Vice Mayor', role: 'Municipal Vice Mayor', term: '2025 - 2028', committee: 'Sangguniang Bayan Presiding Officer' }
]

const councilors = [
  { name: 'Hon. SB Member 1', committee: 'Chair, Committee on Appropriations & Finance' },
  { name: 'Hon. SB Member 2', committee: 'Chair, Committee on Health & Social Services' },
  { name: 'Hon. SB Member 3', committee: 'Chair, Committee on Education & Culture' },
  { name: 'Hon. SB Member 4', committee: 'Chair, Committee on Agriculture & Infrastructure' },
  { name: 'Hon. SB Member 5', committee: 'Chair, Committee on Environment & Natural Resources' },
  { name: 'Hon. SB Member 6', committee: 'Chair, Committee on Public Safety & Disaster Management' },
  { name: 'Hon. ABC President', committee: 'Ex-Officio Member (Liga ng mga Barangay)' },
  { name: 'Hon. SK Federation President', committee: 'Ex-Officio Member (Youth & Sports Development)' }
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
          <span>Elected Officials</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <UserCheck class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Elected Officials</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Meet the municipal executive leadership and Sangguniang Bayan council members.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-10">
      <!-- Executive Leadership -->
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Building class="h-6 w-6 text-blue-600 dark:text-blue-400" />
          Executive Leadership
        </h2>
        <div class="grid gap-6 sm:grid-cols-2">
          <div v-for="official in executive" :key="official.role" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm flex gap-4 items-center">
            <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-extrabold text-xl">
              LGU
            </div>
            <div>
              <span class="rounded-full bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                {{ official.term }}
              </span>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-1">{{ official.name }}</h3>
              <p class="text-sm text-slate-600 dark:text-slate-400">{{ official.role }}</p>
              <p class="text-xs text-slate-500 dark:text-slate-500 mt-1">{{ official.committee }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Legislative Body -->
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Award class="h-6 w-6 text-blue-600 dark:text-blue-400" />
          Sangguniang Bayan Members
        </h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="c in councilors" :key="c.name" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900 dark:text-white">{{ c.name }}</h3>
            <p class="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-1">Sangguniang Bayan Member</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-2">{{ c.committee }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
