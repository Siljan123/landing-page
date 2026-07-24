<!-- components/HrBulletin.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { Bell, Briefcase, Award, PartyPopper, FileText, TrendingUp, Trophy } from 'lucide-vue-next'

const tabs = [
  { key: 'memos', label: 'Memos & Directives', icon: Bell, badge: '2 New', badgeColor: 'blue' },
  { key: 'vacant', label: 'Vacant Plantilla', icon: Briefcase, badge: '12 Posts', badgeColor: 'gray' },
  { key: 'promotions', label: 'Promotions & Awards', icon: Award, badge: 'Update', badgeColor: 'purple' },
  { key: 'celebrants', label: 'July Celebrants', icon: PartyPopper, badge: '3 Today', badgeColor: 'amber' },
]

const activeTab = ref('promotions')

const promotionsAndAwards = [
  {
    type: 'PLANTILLA PROMOTION',
    typeColor: 'purple',
    icon: TrendingUp,
    iconBg: 'bg-indigo-600',
    name: 'Diana Rose P. Santos',
    detail: 'Promoted to: Chief Administrative Officer (SG-24)',
    meta: "Effective: July 01, 2026",
    cardBg: 'bg-slate-50 dark:bg-slate-800/40',
  },
  {
    type: 'SERVICE MILESTONE AWARD',
    typeColor: 'amber',
    icon: Trophy,
    iconBg: 'bg-amber-500',
    name: 'Benjamin K. Arnaldo',
    detail: '25 Years of Exemplary Public Service Dedication',
    meta: "Assigned: Assessor's Office",
    cardBg: 'bg-amber-50/60 dark:bg-amber-900/10',
  },
]
const badgeClasses: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  gray: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
  purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
}
</script>

<template>
  <div class="rounded-md overflow-hidden border mt-10 mb-10 max-w-7xl mx-auto border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
    <!-- Header -->
    <div class="bg-slate-900 dark:bg-slate-950 px-6 py-5 flex items-center justify-between">
      <div>
        <div class="flex items-center gap-1.5 text-xs font-semibold text-blue-400 tracking-wide mb-1">
          <span class="h-1.5 w-1.5 rounded-full bg-blue-400" />
          INTERNAL CAREER & PERSONNEL PORTAL
        </div>
        <h2 class="text-xl font-bold text-white">Human Resources Bulletin</h2>
      </div>
      <button
        class="flex items-center gap-2 rounded-md bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-4 py-2 transition"
      >
        <FileText class="h-4 w-4" />
        Employee Handbook
      </button>
    </div>

    <!-- Tabs -->
    <div class="flex items-center gap-8 px-6 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="flex items-center gap-2 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition"
        :class="activeTab === tab.key
          ? 'border-blue-600 text-slate-900 dark:text-white'
          : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'"
        @click="activeTab = tab.key"
      >
        <component :is="tab.icon" class="h-4 w-4" />
        {{ tab.label }}
        <span
          class="text-xs font-semibold px-2 py-0.5 rounded-full"
          :class="badgeClasses[tab.badgeColor]"
        >
          {{ tab.badge }}
        </span>
      </button>
    </div>

    <!-- Content -->
    <div class="p-6">
      <div v-if="activeTab === 'promotions'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="item in promotionsAndAwards"
          :key="item.name"
          class="rounded-lg border border-slate-200 dark:border-slate-800 p-5 flex gap-4"
          :class="item.cardBg"
        >
          <div
            class="h-11 w-11 rounded-lg flex items-center justify-center shrink-0"
            :class="item.iconBg"
          >
            <component :is="item.icon" class="h-5 w-5 text-white" />
          </div>
          <div>
            <span
              class="text-[11px] font-bold tracking-wide"
              :class="item.typeColor === 'purple' ? 'text-purple-600 dark:text-purple-400' : 'text-amber-700 dark:text-amber-400'"
            >
              {{ item.type }}
            </span>
            <h3 class="font-bold text-slate-900 dark:text-white mt-1">{{ item.name }}</h3>
            <p class="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{{ item.detail }}</p>
            <p class="text-xs text-slate-400 mt-1">{{ item.meta }}</p>
          </div>
        </div>
      </div>

      <div v-else class="text-sm text-slate-400 text-center py-12">
        Content for "{{ tabs.find(t => t.key === activeTab)?.label }}" goes here.
      </div>
    </div>
  </div>
</template>