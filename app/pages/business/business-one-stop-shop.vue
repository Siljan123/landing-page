<script setup lang="ts">
import { Building2, CheckCircle2, Clock, FileText, ArrowRight } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const steps = [
  { step: '1', title: 'Submit Documents', desc: 'Unified Application Form, DTI/SEC registration, Barangay Clearance, and Occupancy Permit.' },
  { step: '2', title: 'Assessment & Verification', desc: 'Joint assessment by Treasury, Bureau of Fire Protection (BFP), and Health Officer.' },
  { step: '3', title: 'Payment of Taxes & Fees', desc: 'Settle regulatory fees and local business tax via single window counter or online portal.' },
  { step: '4', title: 'Issuance of Business Permit', desc: 'Receive your Mayor’s Permit, Business Plate, and Tax Clearance certificate.' }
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
          <span>Business One-Stop Shop (BOSS)</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Building2 class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Business One-Stop Shop (BOSS)</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Fast, transparent, and integrated registration for new business permits and annual renewals.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-8">
      <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
        <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-6">4-Step Registration Process</h2>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="s in steps" :key="s.step" class="relative rounded-lg border border-slate-100 dark:border-slate-800 p-5 bg-slate-50/50 dark:bg-slate-900/40">
            <span class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white font-extrabold text-xs mb-3">
              {{ s.step }}
            </span>
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-1">{{ s.title }}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
