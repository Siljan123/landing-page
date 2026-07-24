<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Users,
  Landmark,
  HeartPulse,
  Map,
  FolderKanban,
  ShieldAlert,
  ChevronRight,
  RefreshCw,
  ExternalLink,
  ArrowUp,
  Terminal,
} from 'lucide-vue-next'

interface TerminalLink {
  label: string
  icon: any
}

interface Stat {
  label: string
  value: string
  valueClass?: string
}

interface Module {
  id: string
  name: string
  status: string
  statusClass: string
  icon: any
  badge: string
  title: string
  dbNode: string
  syncStatus: string
  stats: Stat[]
  actionLabel: string
  terminals: TerminalLink[]
}

const modules: Module[] = [
  {
    id: 'hrms',
    name: 'Human Resources (HRMS)',
    status: 'System Core: Active',
    statusClass: 'text-emerald-400',
    icon: Users,
    badge: 'MODULE ATTACHED',
    title: 'Human Resources Core',
    dbNode: 'DB-HRMS-PROD',
    syncStatus: 'Synced & Secure',
    stats: [
      { label: 'Active Employees', value: '1,204' },
      { label: 'Pending Leave Requests', value: '18', valueClass: 'text-amber-400' },
    ],
    actionLabel: 'Run Payroll Sync',
    terminals: [
      { label: 'Employee 201 Files', icon: Users },
      { label: 'Attendance Logs', icon: Terminal },
    ],
  },
  {
    id: 'financial',
    name: 'Financial & Treasury',
    status: 'Standby Mode',
    statusClass: 'text-slate-400',
    icon: Landmark,
    badge: 'MODULE ATTACHED',
    title: 'Financial & Treasury Ledger Core',
    dbNode: 'DB-FMIS-PROD',
    syncStatus: 'Synced & Secure',
    stats: [
      { label: 'Quarterly Revenue Target', value: 'P42.8M' },
      { label: 'Disbursed Allocation', value: '89.4%', valueClass: 'text-emerald-400' },
    ],
    actionLabel: 'Process Payroll Run',
    terminals: [
      { label: 'Real Property Tax Portal', icon: Landmark },
      { label: 'Cashier Treasury Logs', icon: FolderKanban },
    ],
  },
  {
    id: 'health',
    name: 'Public Health Network',
    status: 'Standby Mode',
    statusClass: 'text-slate-400',
    icon: HeartPulse,
    badge: 'MODULE ATTACHED',
    title: 'Public Health Network Core',
    dbNode: 'DB-PHN-PROD',
    syncStatus: 'Synced & Secure',
    stats: [
      { label: 'Registered Patients', value: '8,932' },
      { label: 'Vaccine Stock Level', value: '76.2%', valueClass: 'text-emerald-400' },
    ],
    actionLabel: 'Sync Health Records',
    terminals: [
      { label: 'Barangay Health Stations', icon: HeartPulse },
      { label: 'Immunization Logs', icon: Terminal },
    ],
  },
  {
    id: 'barangay',
    name: 'Barangay System',
    status: '32 Nodes Connected',
    statusClass: 'text-blue-400',
    icon: Map,
    badge: 'MODULE ATTACHED',
    title: 'Barangay Administrative Network',
    dbNode: 'DB-BRGY-PROD',
    syncStatus: 'Synced & Secure',
    stats: [
      { label: 'Active Barangay Nodes', value: '32' },
      { label: 'Pending Certifications', value: '14', valueClass: 'text-amber-400' },
    ],
    actionLabel: 'Broadcast Advisory',
    terminals: [
      { label: 'Barangay Clearance Portal', icon: Map },
      { label: 'Resident Records', icon: Terminal },
    ],
  },
  {
    id: 'compliance',
    name: 'Compliance & Transparency',
    status: 'Procurement & Seals',
    statusClass: 'text-slate-400',
    icon: FolderKanban,
    badge: 'MODULE ATTACHED',
    title: 'Compliance & Transparency Core',
    dbNode: 'DB-COMP-PROD',
    syncStatus: 'Synced & Secure',
    stats: [
      { label: 'Active Bids', value: '9' },
      { label: 'Transparency Seal Score', value: '98.1%', valueClass: 'text-emerald-400' },
    ],
    actionLabel: 'Generate Compliance Report',
    terminals: [
      { label: 'Procurement Bulletin', icon: FolderKanban },
      { label: 'Audit Trail Logs', icon: Terminal },
    ],
  },
  {
    id: 'safety',
    name: 'Command Safety Hub',
    status: '1 Live Alert',
    statusClass: 'text-red-400',
    icon: ShieldAlert,
    badge: 'MODULE ATTACHED',
    title: 'Command Safety & Disaster Hub',
    dbNode: 'DB-MDRRMO-PROD',
    syncStatus: 'Synced & Secure',
    stats: [
      { label: 'Active Alerts', value: '1', valueClass: 'text-red-400' },
      { label: 'Response Units Ready', value: '94.0%', valueClass: 'text-emerald-400' },
    ],
    actionLabel: 'Dispatch Alert Broadcast',
    terminals: [
      { label: 'Emergency Response Map', icon: Map },
      { label: 'Incident Logs', icon: Terminal },
    ],
  },
]

const activeId = ref('financial')

const activeModule = computed(() => modules.find((m) => m.id === activeId.value) ?? modules[0])

function selectModule(id: string) {
  activeId.value = id
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <section class="dark:bg-gray-900 px-6 py-8">
    <div class="mx-auto max-w-7xl">
      <h2 class="text-3xl font-extrabold text-slate-900">Integrated Enterprise Suite</h2>
      <p class="mt-2 text-slate-500">
        Select a department module below to mount its active database, live telemetry, and control
        sub-systems.
      </p>
      <div
        class="mt-4 grid grid-cols-1 gap-0 overflow-hidden rounded-lg w-full border dark:bg-gray-900 border-slate-100 dark:border-slate-800 bg-[#192748] lg:grid-cols-[340px_2fr]"
      >
        <!-- Sidebar -->
        <div class="border-b border-slate-800 p-5 lg:border-b-0 lg:border-r">
          <p class="mb-3 text-xs font-semibold tracking-wider text-slate-500">
            AVAILABLE SUBSYSTEMS
          </p>
          <div class="space-y-2">
            <button
              v-for="mod in modules"
              :key="mod.id"
              class="flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition"
              :class="
                activeId === mod.id
                  ? 'border-emerald-500/60 bg-emerald-500/10'
                  : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900/70'
              "
              @click="selectModule(mod.id)"
            >
              <div class="flex items-center gap-3">
                <div
                  class="flex h-10 w-10 items-center justify-center rounded-lg"
                  :class="activeId === mod.id ? 'bg-emerald-500/20' : 'bg-slate-800'"
                >
                  <component
                    :is="mod.icon"
                    class="h-5 w-5"
                    :class="activeId === mod.id ? 'text-emerald-400' : 'text-slate-300'"
                  />
                </div>
                <div>
                  <p class="text-sm font-semibold text-white">{{ mod.name }}</p>
                  <p class="text-xs" :class="mod.statusClass">{{ mod.status }}</p>
                </div>
              </div>
              <ChevronRight class="h-4 w-4 shrink-0 text-slate-500" />
            </button>
          </div>
        </div>
        <!-- Detail panel -->
        <div v-if="activeModule" class="flex flex-col p-6">
          <div class="flex items-start justify-between">
            <div>
              <span
                class="inline-block rounded bg-blue-500/10 px-2 py-1 text-[10px] font-bold tracking-wider text-blue-400"
              >
                {{ activeModule.badge }}
              </span>
              <h3 class="mt-2 text-2xl font-bold text-white">{{ activeModule.title }}</h3>
            </div>
            <div class="text-right text-xs text-slate-400">
              <p>
                Database Node:
                <span class="font-semibold text-slate-200">{{ activeModule.dbNode }}</span>
              </p>
              <p class="mt-1 flex items-center justify-end gap-1 text-emerald-400">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {{ activeModule.syncStatus }}
              </p>
            </div>
          </div>
          <div class="my-5 border-t border-slate-800" />
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div
              v-for="stat in activeModule.stats"
              :key="stat.label"
              class="rounded-xl border border-slate-800 bg-slate-900/40 p-4"
            >
              <p class="text-xs text-slate-400">{{ stat.label }}</p>
              <p class="mt-2 text-2xl font-bold" :class="stat.valueClass ?? 'text-white'">
                {{ stat.value }}
              </p>
            </div>
            <div class="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <p class="text-xs text-slate-400">System Operations</p>
              <button
                class="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <RefreshCw class="h-4 w-4" />
                {{ activeModule.actionLabel }}
              </button>
            </div>
          </div>

          <p class="mb-3 mt-8 text-sm font-semibold text-slate-300">Launch Workspace Terminals</p>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              v-for="term in activeModule.terminals"
              :key="term.label"
              href="#"
              class="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/40 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-900/70"
            >
              <span class="flex items-center gap-2">
                <component :is="term.icon" class="h-4 w-4 text-blue-400" />
                {{ term.label }}
              </span>
              <ExternalLink class="h-4 w-4 text-slate-500" />
            </a>
          </div>

          <div
            class="mt-auto flex items-center justify-between border-t border-slate-800 pt-5 text-xs text-slate-500"
          >
            <span class="flex items-center gap-2">
              <Terminal class="h-3.5 w-3.5" />
              Operations terminal verified under SSL protocol layer.
            </span>
            <button
              class="rounded-md border border-slate-700 bg-slate-900/60 px-3 py-2 font-semibold text-slate-300 transition hover:bg-slate-800"
            >
              Master Infrastructure Specs
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll to top -->
    <button
      class="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <ArrowUp class="h-5 w-5" />
    </button>
  </section>
</template>
