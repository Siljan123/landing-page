<script setup lang="ts">
import { History, BookOpen, MapPin, Calendar, Award } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <!-- Hero Header -->
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <NuxtLink to="/" class="hover:underline">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/lguProfile" class="hover:underline">LGU Profile</NuxtLink>
          <span>/</span>
          <span>History & Heritage</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <History class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">History & Heritage</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Uncovering the historical roots, cultural traditions, and monumental milestones that shaped the Municipality of San Francisco.
        </p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-24">
      <div class="grid gap-8 lg:grid-cols-3">
        <!-- Main Narrative Area -->
        <div class="lg:col-span-2 space-y-6">
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
            <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen class="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Founding & Early Beginnings
            </h2>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
              The Municipality of San Francisco was established through historical legislative enactments that transformed early settlements into a thriving local government unit. Originally inhabited by vibrant indigenous communities and early settlers, the area grew rapidly due to its fertile land and strategic coastal location.
            </p>
            <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Through decades of dedicated community building, San Francisco evolved into a regional economic hub while preserving its deep cultural roots and environmental heritage.
            </p>
          </div>

          <!-- Timeline -->
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
            <h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Calendar class="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Historical Milestones
            </h2>
            <div class="space-y-4 border-l-2 border-blue-500 pl-4 ml-2">
              <div class="relative">
                <span class="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wide">1950s</span>
                <h3 class="text-base font-semibold text-slate-900 dark:text-white">Official Municipal Charter</h3>
                <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">Formal recognition as an independent municipal entity under national legislation.</p>
              </div>
              <div class="relative">
                <span class="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wide">1980s</span>
                <h3 class="text-base font-semibold text-slate-900 dark:text-white">Agricultural & Trade Expansion</h3>
                <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">Establishment of key public markets, agricultural trading networks, and municipal infrastructure.</p>
              </div>
              <div class="relative">
                <span class="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wide">2000s - Present</span>
                <h3 class="text-base font-semibold text-slate-900 dark:text-white">Modernization & E-Governance</h3>
                <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">Implementation of digital public services, environmental sustainability projects, and eco-tourism programs.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar Info -->
        <div class="space-y-6">
          <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] p-6 shadow-sm">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Award class="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Cultural Heritage
            </h3>
            <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li class="flex items-center gap-2">
                <span class="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                Annual Town Fiesta & Cultural Pageant
              </li>
              <li class="flex items-center gap-2">
                <span class="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                Historical Landmarks & Public Plaza
              </li>
              <li class="flex items-center gap-2">
                <span class="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                Traditional Artisanal Crafts & Cuisine
              </li>
            </ul>
          </div>

          <div class="rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 p-6 text-sm">
            <h4 class="font-bold text-blue-900 dark:text-blue-200 mb-2 flex items-center gap-1.5">
              <MapPin class="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Heritage Office Contact
            </h4>
            <p class="text-slate-600 dark:text-slate-300 text-xs">
              Municipal Tourism & Heritage Affairs Office<br>
              Town Hall Building, 2nd Floor<br>
              Email: heritage@sanfrancisco.gov.ph
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
