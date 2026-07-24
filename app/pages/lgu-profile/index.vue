<script setup lang="ts">
import { Landmark, History, BarChart3, Users, MapPin, ArrowRight } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const subPages = [
  {
    title: 'History & Heritage',
    description: 'Discover the rich history, cultural background, and heritage of the Municipality of San Francisco.',
    href: '/lgu-profile/history-heritage',
    icon: History
  },
  {
    title: 'Quick Facts & Demographics',
    description: 'Explore statistical data, population metrics, geographic boundaries, and municipal socio-economic indicators.',
    href: '/lgu-profile/quick-facts',
    icon: BarChart3
  },
  {
    title: 'Organizational Structure',
    description: 'Learn about the leadership hierarchy, municipal departments, key personnel, and administrative workflow.',
    href: '/lgu-profile/organizational-structure',
    icon: Users
  },
  {
    title: 'Barangay Directory',
    description: 'Find contact details, barangay captains, locations, and profile information for all local barangays.',
    href: '/lgu-profile/barangay-directory',
    icon: MapPin
  }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <!-- Hero Banner -->
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <span>Home</span>
          <span>/</span>
          <span>LGU Profile</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <Landmark class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">LGU Profile</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Comprehensive information regarding the history, demographic metrics, administrative structure, and barangay governance of the Municipality of San Francisco.
        </p>
      </div>
    </div>

    <!-- Main Content -->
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
