<script setup lang="ts">
import { ref } from 'vue'
import {
  FileText,
  Users,
  Clock,
  Scale,
  MapPin,
  Mail,
  Users as UsersIcon,
  Download,
  Calendar,
  Landmark,
  SquarePen,
} from 'lucide-vue-next'

interface Ordinance {
  code: string
  title: string
  description: string
}

type TabKey = 'ordinances' | 'resolutions' | 'committees' | 'calendar'

const tabs: { key: TabKey; label: string; icon: any }[] = [
  { key: 'ordinances', label: 'Key Ordinances', icon: Scale },
  { key: 'resolutions', label: 'Resolutions', icon: FileText },
  { key: 'committees', label: 'Committees', icon: Users },
  { key: 'calendar', label: 'Session Calendar', icon: Clock },
]

const activeTab = ref<TabKey>('ordinances')

const ordinances: Ordinance[] = [
  {
    code: 'Ordinance No. 2026-04',
    title: 'Comprehensive Single-Use Non-Biodegradable Regulation Act within commercial blocks.',
    description: '',
  },
  {
    code: 'Ordinance No. 2026-03',
    title:
      'Establishing institutional funding allocations for Barangay Data Hub structural deployments.',
    description: '',
  },
]

const presidingOfficer = {
  name: 'Hon. Maria Elena G. Vega',
  role: 'Municipal Vice Mayor',
  quote:
    'Legislation is the foundation of durable progression. Our sessions stay committed to co-authoring policies that uphold civil clarity, transparency, and municipal equity.',
  location: '3rd Floor, Sangguniang Bayan Session Hall',
  email: 'vicemayor@sanfrancisco.gov.ph',
  members: '10 Elected Council Members (Sangguniang Bayan)',
}

const stats = {
  ordinances: 14,
  resolutions: 112,
}
</script>

<template>
  <div class="min-h-screen dark:bg-black bg-slate-100 px-6 py-10 md:px-12">
    <div class="mx-auto max-w-7xl dark:">
      <!-- Header -->
      <div class="mb-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 class="text-4xl font-extrabold tracking-tight dark:text-gray-100 text-slate-900">
            The Legislative Office Portal
          </h1>
          <p class="mt-2 text-slate-500">
            Sanggunian Bayan ordinances, active civic acts, session calendars, and committee
            rosters.
          </p>
        </div>

        <div
          class="flex items-center gap-3 rounded-sm border border-slate-200 bg-white px-4 py-3 shadow-sm"
        >
          <Calendar class="h-4 w-4 text-violet-600" />
          <span class="text-xs uppercase tracking-wide text-slate-400">Next Plenary Session:</span>
          <span class="text-sm font-semibold text-violet-700">July 16, 2026 (09:00 AM)</span>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 dark:bg-black lg:grid-cols-[1fr_380px]">
        <!-- Left: Archives Hub -->
        <div class="overflow-hidden rounded-sm border border-slate-200  dark:-bg-gray-700 shadow-sm">
          <div
            class="flex items-center justify-between  bg-gradient-to-r from-[#241a3d] to-[#3a2566] px-6 py-4"
          >
            <div class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-sm bg-violet-400" />
              <span class="text-sm font-bold tracking-wide text-white"
                >LEGISLATIVE ARCHIVES HUB</span
              >
            </div>
            <span class="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
              Public Access Node
            </span>
          </div>

          <!-- Tabs -->
          <div class="flex gap-6 border-b dark:bg-black dark:border-gray-500 border-slate-100 px-6">
            <button
              v-for="tab in tabs"
              :key="tab.key"
              @click="activeTab = tab.key"
              class="flex items-center gap-2 border-b-2 py-4 text-sm font-medium transition-colors"
              :class="
                activeTab === tab.key
                  ? 'border-violet-600 text-violet-700'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              "
            >
              <component :is="tab.icon" class="h-4 w-4" />
              {{ tab.label }}
            </button>
          </div>

          <!-- Tab content -->
          <div class="px-6 dark:bg-slate-900 py-5">
            <template v-if="activeTab === 'ordinances'">
              <div class="mb-3 flex items-center justify-between">
                <h2 class="font-semibold dark:text-gray-400 text-slate-900">Recently Enacted Municipal Ordinances</h2>
                <span class="text-xs dark:text-gray-100 text-slate-400">Official Gazettes</span>
              </div>

              <div class="divide-y divide-slate-100">
                <div
                  v-for="ord in ordinances"
                  :key="ord.code"
                  class="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p class="font-semibold text-slate-900">{{ ord.code }}</p>
                    <p class="mt-1 text-sm text-slate-500">{{ ord.title }}</p>
                  </div>
                  <button
                    class="flex shrink-0 items-center gap-1.5 rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
                  >
                    PDF
                    <Download class="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </template>

            <template v-else>
              <div class="flex h-40 items-center justify-center text-sm text-slate-400">
                No {{ tabs.find((t) => t.key === activeTab)?.label.toLowerCase() }} to display yet.
              </div>
            </template>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between border-t dark:bg-gray-500 border-slate-100 px-6 py-4">
            <div class="flex items-center gap-2 text-xs text-slate-400">
              <SquarePen class="h-3.5 w-3.5 text-violet-500" />
              Records managed through the municipal legislative tracking index system.
            </div>
            <a href="#" class="text-xs font-semibold text-violet-700 hover:underline">
              Public Document Index
            </a>
          </div>
        </div>

        <!-- Right: Presiding Officer card -->
        <div
          class="flex flex-col overflow-hidden rounded-lg border border-slate-200 dark:bg-black bg-white shadow-sm"
        >
          <div class="p-6">
            <div class="flex items-start gap-4">
              <div
                class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-purple-700"
              >
                <Landmark class="h-7 w-7 text-white" />
              </div>
              <div>
                <span class="text-xs font-bold tracking-wide text-violet-600"
                >PRESIDING OFFICER</span
                >
                <h3 class="mt-0.5 text-lg font-bold text-slate-900">{{ presidingOfficer.name }}</h3>
                <p class="text-sm text-slate-500">{{ presidingOfficer.role }}</p>
              </div>
            </div>

            <blockquote
              class="mt-5 rounded-x bg-violet-50 px-4 py-3 text-sm italic leading-relaxed text-slate-600"
            >
              "{{ presidingOfficer.quote }}"
            </blockquote>

            <div class="mt-5 space-y-3 text-sm text-slate-600">
              <div class="flex items-center gap-3">
                <MapPin class="h-4 w-4 shrink-0 text-violet-500" />
                <span>{{ presidingOfficer.location }}</span>
              </div>
              <div class="flex items-center gap-3">
                <Mail class="h-4 w-4 shrink-0 text-violet-500" />
                <span>{{ presidingOfficer.email }}</span>
              </div>
              <div class="flex items-center gap-3">
                <UsersIcon class="h-4 w-4 shrink-0 text-violet-500" />
                <span>{{ presidingOfficer.members }}</span>
              </div>
            </div>
          </div>

          <!-- Stats -->
          <div class="mx-6 mb-6 rounded-md bg-gradient-to-br from-[#1a1330] to-[#241a3d] p-5">
            <p class="mb-3 text-xs font-bold tracking-wide text-slate-300">
              2026 ENACTED FRAMEWORKS
            </p>
            <div class="grid grid-cols-2 gap-3">
              <div class="rounded-xl bg-white/5 px-4 py-3">
                <p class="text-xs text-slate-400">Approved Acts</p>
                <p class="mt-1 text-xl font-extrabold text-violet-300">
                  {{ stats.ordinances }} Ordinances
                </p>
              </div>
              <div class="rounded-xl bg-white/5 px-4 py-3">
                <p class="text-xs text-slate-400">Resolutions Passed</p>
                <p class="mt-1 text-xl font-extrabold text-fuchsia-400">
                  {{ stats.resolutions }} Acts
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
