<script setup lang="ts">
import { Gavel, Download, Calendar, DollarSign, CheckCircle2 } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const bids = [
  { refNo: 'BAC-2025-012', project: 'Construction of Multi-Purpose Evacuation Center Phase 2', abc: '₱12,500,000.00', deadline: 'Mar 15, 2025', status: 'Active Bidding' },
  { refNo: 'BAC-2025-009', project: 'Supply & Delivery of Medical Equipment for MHO', abc: '₱4,200,000.00', deadline: 'Mar 08, 2025', status: 'Under Evaluation' },
  { refNo: 'BAC-2024-045', project: 'Asphalting of Municipal Farm-to-Market Road Network', abc: '₱18,900,000.00', deadline: 'Dec 20, 2024', status: 'Awarded' }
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
          <span>Bids and Awards Committee</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Gavel class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Bids and Awards Committee (BAC)</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Public opportunities, procurement notices, invitation to bid, and contract awards compliance.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Procurement Notices & Opportunities</h2>
        <p class="text-sm text-slate-600 dark:text-slate-400 mb-6">
          In compliance with RA 9184 (Government Procurement Reform Act), all municipal procurement opportunities are posted transparently below.
        </p>

        <div class="space-y-4">
          <div v-for="bid in bids" :key="bid.refNo" class="rounded-lg border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-500 transition">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">{{ bid.refNo }}</span>
                <span class="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {{ bid.status }}
                </span>
              </div>
              <h3 class="text-base font-bold text-slate-900 dark:text-white">{{ bid.project }}</h3>
              <div class="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400 mt-2">
                <span><strong>Approved Budget (ABC):</strong> {{ bid.abc }}</span>
                <span><strong>Deadline:</strong> {{ bid.deadline }}</span>
              </div>
            </div>
            <button class="flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700">
              <Download class="h-4 w-4" />
              ITB Document
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
