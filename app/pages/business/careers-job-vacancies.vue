<script setup lang="ts">
import { Users, Briefcase, Calendar, MapPin, Send } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const jobs = [
  { title: 'Administrative Officer V', office: 'Municipal Planning & Development Office', grade: 'SG-18', deadline: 'Mar 30, 2025' },
  { title: 'Information Technology Officer I', office: 'Management Information System (MIS)', grade: 'SG-19', deadline: 'Apr 05, 2025' },
  { title: 'Civil Engineer II', office: 'Municipal Engineering Office', grade: 'SG-16', deadline: 'Mar 25, 2025' },
  { title: 'Community Health Nurse', office: 'Municipal Health Office', grade: 'SG-15', deadline: 'Apr 10, 2025' }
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
          <span>Careers & Job Vacancies</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Users class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Careers & Job Vacancies</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Public career opportunities, civil service recruitment notices, and municipal job openings.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24 space-y-6">
      <div class="grid gap-6 sm:grid-cols-2">
        <div v-for="job in jobs" :key="job.title" class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex justify-between items-start mb-2">
              <span class="rounded bg-blue-100 dark:bg-blue-950 px-2 py-0.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                {{ job.grade }}
              </span>
              <span class="text-xs text-slate-500 dark:text-slate-400">Deadline: {{ job.deadline }}</span>
            </div>
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mt-1">{{ job.title }}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">📍 {{ job.office }}</p>
          </div>
          <button class="mt-6 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700 w-full">
            <Send class="h-4 w-4" />
            Apply for Position
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
