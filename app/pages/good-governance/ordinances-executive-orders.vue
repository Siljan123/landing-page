<script setup lang="ts">
import { FileText, Download, Calendar, Search, ShieldCheck } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const documents = [
  { title: 'Municipal Ordinance No. 2025-001', description: 'Comprehensive Revenue Code & Local Taxation Amendments for FY 2025', date: 'Jan 15, 2025', category: 'Ordinance' },
  { title: 'Executive Order No. 2025-004', description: 'Reconstitution of the Municipal Disaster Risk Reduction and Management Council', date: 'Feb 02, 2025', category: 'Executive Order' },
  { title: 'Municipal Ordinance No. 2024-088', description: 'Solid Waste Management & Single-Use Plastic Regulation Framework', date: 'Nov 12, 2024', category: 'Ordinance' },
  { title: 'Executive Order No. 2024-022', description: 'Institutionalizing the Business One-Stop Shop (BOSS) Streamlining Directives', date: 'Oct 05, 2024', category: 'Executive Order' }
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
          <span>Ordinances &amp; Executive Orders</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <FileText class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Ordinances &amp; Executive Orders</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Public repository of municipal ordinances, legislative resolutions, and executive directives.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-4">
        <div v-for="doc in documents" :key="doc.title" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span :class="doc.category === 'Ordinance' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'" class="rounded-md px-2.5 py-0.5 text-xs font-bold">
                {{ doc.category }}
              </span>
              <span class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Calendar class="h-3.5 w-3.5" />
                {{ doc.date }}
              </span>
            </div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">{{ doc.title }}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">{{ doc.description }}</p>
          </div>
          <button class="flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700">
            <Download class="h-4 w-4" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
