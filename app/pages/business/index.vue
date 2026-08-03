<script setup lang="ts">
import { Briefcase, Building2, FileCheck, TrendingUp, Users, ArrowRight } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const subPages = [
  {
    title: 'Business One-Stop Shop (BOSS)',
    description: 'Streamlined online and physical center for business registration, clearances, and annual renewals.',
    href: '/business/business-one-stop-shop',
    icon: Building2
  },
  {
    title: 'Permits & Licensing',
    description: 'Requirements, forms, fee schedules, and compliance standards for mayor permits and building permits.',
    href: '/business/permits-licensing',
    icon: FileCheck
  },
  {
    title: 'Investment Profile',
    description: 'Economic indicators, priority investment sectors, municipal incentives, and infrastructure roadmap.',
    href: '/business/investment-profile',
    icon: TrendingUp
  },
  {
    title: 'Careers & Job Vacancies',
    description: 'Public sector vacancies, municipal career opportunities, and local employment recruitment notices.',
    href: '/business/careers-job-vacancies',
    icon: Users
  }
]
</script>

<template>
 
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-linear-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <span>Home</span> 
          <span>/</span>
          <span>Business</span>    
          <NuxtImg src="/assets/logo/cat.jpg"/>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Briefcase class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Business & Commerce</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Foster local economic development, streamline permits, and explore municipal investment opportunities.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24">
      <div class="grid gap-6 sm:grid-cols-2">
        <NuxtLink
          v-for="page in subPages"
          :key="page.title"
          :to="page.href"
          class="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm transition hover:shadow-md hover:border-blue-500 dark:hover:border-blue-500"
        >
          <div>
            <div class="flex items-center gap-3 mb-4">
              <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                <component :is="page.icon" class="h-6 w-6" />
              </div>
              <h2 class="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {{ page.title }}
              </h2>
            </div>
            <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              {{ page.description }}
            </p>
          </div>
          <div class="flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
            <span>Explore Page</span>
            <ArrowRight class="ml-2 h-4 w-4" />
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
