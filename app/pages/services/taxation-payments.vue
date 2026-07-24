<script setup lang="ts">
import { CreditCard, DollarSign, CheckCircle2, ShieldCheck } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const taxTypes = [
  { title: 'Real Property Tax (RPT / Amilyar)', desc: 'Pay annual or quarterly land, building, and machinery taxes online.', discount: '10% Early Bird Discount in Q1' },
  { title: 'Business Tax & Local Taxes', desc: 'Assess and pay municipal business taxes, regulatory clearance fees, and licenses.', discount: 'Flexible Payment Installments' },
  { title: 'Franchise & Community Tax (Cedula)', desc: 'Digital application for tricycle franchise tax and instant electronic Cedula issuance.', discount: 'Instant E-Certificate' }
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
          <span>Taxation & Payments</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <CreditCard class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Taxation & Payments</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Electronic assessment and digital payment channels for local taxes and fees.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-3">
        <div v-for="t in taxTypes" :key="t.title" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span class="rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 text-xs font-extrabold">
              {{ t.discount }}
            </span>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-3 mb-2">{{ t.title }}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{{ t.desc }}</p>
          </div>
          <button class="mt-6 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700 w-full">
            <CreditCard class="h-4 w-4" />
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
