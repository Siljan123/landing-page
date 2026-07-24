<script setup lang="ts">
import { FileText, Search, CheckCircle, Clock, Send } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const requests = [
  { type: 'Certificate of Live Birth', fee: '₱100.00', processing: '15 Minutes (Express)' },
  { type: 'Certificate of Marriage', fee: '₱100.00', processing: '15 Minutes (Express)' },
  { type: 'Certificate of Death', fee: '₱100.00', processing: '15 Minutes (Express)' },
  { type: 'Certificate of No Marriage (CENOMAR)', fee: '₱210.00 (PSA Intermediated)', processing: '3-5 Working Days' }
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
          <span>Online Civil Registry</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <FileText class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Online Civil Registry</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Request certified true copies of birth, marriage, and death records online.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="r in requests" :key="r.type" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span class="rounded bg-blue-100 dark:bg-blue-950 px-2.5 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
              Civil Registry Service
            </span>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-2">{{ r.type }}</h3>
            <div class="flex justify-between items-center text-xs text-slate-600 dark:text-slate-400 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
              <span><strong>Fee:</strong> {{ r.fee }}</span>
              <span><strong>Time:</strong> {{ r.processing }}</span>
            </div>
          </div>
          <button class="mt-6 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700 w-full">
            <Send class="h-4 w-4" />
            File Request Online
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
