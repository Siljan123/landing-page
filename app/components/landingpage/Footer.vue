<script setup lang="ts">
import { Phone, Mail, Activity } from 'lucide-vue-next'
const contactDetails = {
  address: ['Municipal Hall Compound, Central Avenue,', 'Barangay Zone 1, San Francisco'],
  trunkline: '(02) 8888-9999',
  email: 'desk@sanfrancisco.gov.ph',
}

const lifelineUnits = [
  { label: 'Disaster Operations (MDRRMO):', value: '911-0000', highlight: true },
  { label: 'Philippine National Police:', value: '117 / 222-3333', highlight: false },
  { label: 'Bureau of Fire Protection:', value: '333-4444', highlight: false },
]

const componentSectors = [
  'Barangay Sector 1 Overview',
  'Barangay Sector 2 Overview',
  'Barangay Sector 3 Overview',
  'Complete Administrative Map',
]

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer
    class="relative bg-slate-100 dark:bg-[#0b1120] border-t border-slate-200 dark:border-slate-800 px-6 pt-12 pb-6 text-slate-600 dark:text-slate-300 transition-colors duration-300"
  >
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <!-- Contact Details -->
      <div>
        <h3 class="mb-4 text-sm font-bold tracking-wide text-slate-900 dark:text-white">
          CONTACT DETAILS
        </h3>
        <p class="mb-4 text-sm text-slate-500 dark:text-slate-400">
          <span v-for="line in contactDetails.address" :key="line"> {{ line }}<br /> </span>
        </p>
        <div class="space-y-2 text-sm">
          <p class="flex items-center gap-2">
            <Phone class="h-4 w-4 text-slate-500 dark:text-slate-400" />
            Trunkline: {{ contactDetails.trunkline }}
          </p>
          <p class="flex items-center gap-2">
            <Mail class="h-4 w-4 text-slate-500 dark:text-slate-400" />
            {{ contactDetails.email }}
          </p>
        </div>
      </div>

      <!-- 24/7 Lifeline Units -->
      <div>
        <h3 class="mb-4 flex items-center gap-2 text-sm font-bold tracking-wide text-red-500">
          <Activity class="h-4 w-4" />
          24/7 LIFELINE UNITS
        </h3>
        <div class="space-y-2">
          <div
            v-for="unit in lifelineUnits"
            :key="unit.label"
            class="flex items-center justify-between rounded-md bg-white dark:bg-white/5 border border-slate-200 dark:border-transparent px-3 py-2 text-sm"
          >
            <span class="text-slate-500 dark:text-slate-400">{{ unit.label }}</span>
            <span
              :class="
                unit.highlight
                  ? 'font-bold text-red-500'
                  : 'font-bold text-slate-800 dark:text-white'
              "
            >
              {{ unit.value }}
            </span>
          </div>
        </div>
      </div>

      <!-- Component Sectors -->
      <div>
        <h3 class="mb-4 text-sm font-bold tracking-wide text-slate-900 dark:text-white">
          COMPONENT SECTORS
        </h3>
        <ul class="space-y-2 text-sm">
          <li v-for="sector in componentSectors" :key="sector">
            <a
              href="#"
              class="text-slate-500 dark:text-slate-400 transition hover:text-slate-900 dark:hover:text-white"
              >{{ sector }}</a
            >
          </li>
        </ul>
      </div>

      <!-- Citizen Redress -->
      <div>
        <h3 class="mb-4 text-sm font-bold tracking-wide text-slate-900 dark:text-white">
          CITIZEN REDRESS
        </h3>
        <p class="mb-4 text-sm text-slate-500 dark:text-slate-400">
          Submit public complaints, efficiency reviews, or structural suggestions to our monitoring
          desk.
        </p>
        <div
          class="flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-700/60 px-4 py-3 text-xs font-bold tracking-wide text-slate-800 dark:text-white transition"
        >
         <LandingpageFeedbackDialog/>
        </div>
      </div>
    </div>

    <!-- Divider -->
    <div class="mx-auto mt-10 max-w-7xl border-t border-slate-200 dark:border-white/10 pt-6">
      <div
        class="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row"
      >
        <p>© 2026 Municipality of San Francisco. All Rights Reserved.</p>
        <div class="flex items-center gap-6">
          <a href="#" class="transition hover:text-slate-900 dark:hover:text-white"
            >Privacy Charter</a
          >
          <a href="#" class="transition hover:text-slate-900 dark:hover:text-white"
            >Terms of Performance</a
          >
        </div>
      </div>
    </div>

    <!-- Scroll to top -->
    <button
      class="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <Icon name="lucide:arrow-up" size="24" />
    </button>
  </footer>
</template>
