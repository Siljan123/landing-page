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
  tone?: 'default' | 'warn' | 'good' | 'alert'
}

interface Module {
  id: string
  name: string
  status: string
  statusTone: 'good' | 'idle' | 'info' | 'alert'
  icon: any
  badge: string
  title: string
  dbNode: string
  syncStatus: string
  stats: Stat[]
  actionLabel: string
  terminals: TerminalLink[]
}

// ==========================================
function useModulesData() {
  // Temporary mock data
  const mockData: Module[] = [
    {
      id: 'hrms',
      name: 'Human Resources (HRMS)',
      status: 'System core: active',
      statusTone: 'good',
      icon: Users,
      badge: 'MODULE ATTACHED',
      title: 'Human Resources Core',
      dbNode: 'DB-HRMS-PROD',
      syncStatus: 'Synced & secure',
      stats: [
        { label: 'Active employees', value: '1,204' },
        { label: 'Pending leave requests', value: '18', tone: 'warn' },
      ],
      actionLabel: 'Run payroll sync',
      terminals: [
        { label: 'Employee 201 files', icon: Users },
        { label: 'Attendance logs', icon: Terminal },
      ],
    },
    {
      id: 'financial',
      name: 'Financial & Treasury',
      status: 'Standby mode',
      statusTone: 'idle',
      icon: Landmark,
      badge: 'MODULE ATTACHED',
      title: 'Financial & Treasury Ledger Core',
      dbNode: 'DB-FMIS-PROD',
      syncStatus: 'Synced & secure',
      stats: [
        { label: 'Quarterly revenue target', value: '₱42.8M' },
        { label: 'Disbursed allocation', value: '89.4%', tone: 'good' },
      ],
      actionLabel: 'Process payroll run',
      terminals: [
        { label: 'Real property tax portal', icon: Landmark },
        { label: 'Cashier treasury logs', icon: FolderKanban },
      ],
    },
    {
      id: 'health',
      name: 'Public Health Network',
      status: 'Standby mode',
      statusTone: 'idle',
      icon: HeartPulse,
      badge: 'MODULE ATTACHED',
      title: 'Public Health Network Core',
      dbNode: 'DB-PHN-PROD',
      syncStatus: 'Synced & secure',
      stats: [
        { label: 'Registered patients', value: '8,932' },
        { label: 'Vaccine stock level', value: '76.2%', tone: 'good' },
      ],
      actionLabel: 'Sync health records',
      terminals: [
        { label: 'Barangay health stations', icon: HeartPulse },
        { label: 'Immunization logs', icon: Terminal },
      ],
    },
    {
      id: 'barangay',
      name: 'Barangay System',
      status: '32 nodes connected',
      statusTone: 'info',
      icon: Map,
      badge: 'MODULE ATTACHED',
      title: 'Barangay Administrative Network',
      dbNode: 'DB-BRGY-PROD',
      syncStatus: 'Synced & secure',
      stats: [
        { label: 'Active barangay nodes', value: '32' },
        { label: 'Pending certifications', value: '14', tone: 'warn' },
      ],
      actionLabel: 'Broadcast advisory',
      terminals: [
        { label: 'Barangay clearance portal', icon: Map },
        { label: 'Resident records', icon: Terminal },
      ],
    },
    {
      id: 'compliance',
      name: 'Compliance & Transparency',
      status: 'Procurement & seals',
      statusTone: 'idle',
      icon: FolderKanban,
      badge: 'MODULE ATTACHED',
      title: 'Compliance & Transparency Core',
      dbNode: 'DB-COMP-PROD',
      syncStatus: 'Synced & secure',
      stats: [
        { label: 'Active bids', value: '9' },
        { label: 'Transparency seal score', value: '98.1%', tone: 'good' },
      ],
      actionLabel: 'Generate compliance report',
      terminals: [
        { label: 'Procurement bulletin', icon: FolderKanban },
        { label: 'Audit trail logs', icon: Terminal },
      ],
    },
    {
      id: 'safety',
      name: 'Command Safety Hub',
      status: '1 live alert',
      statusTone: 'alert',
      icon: ShieldAlert,
      badge: 'MODULE ATTACHED',
      title: 'Command Safety & Disaster Hub',
      dbNode: 'DB-MDRRMO-PROD',
      syncStatus: 'Synced & secure',
      stats: [
        { label: 'Active alerts', value: '1', tone: 'alert' },
        { label: 'Response units ready', value: '94.0%', tone: 'good' },
      ],
      actionLabel: 'Dispatch alert broadcast',
      terminals: [
        { label: 'Emergency response map', icon: Map },
        { label: 'Incident logs', icon: Terminal },
      ],
    },
  ]

  const modules = ref<Module[]>(mockData)
  const isLoading = ref(false)

  return { modules, isLoading }
}

const { modules, isLoading } = useModulesData()

const activeId = ref('financial')

const activeModule = computed(() => {
  if (!modules.value.length) return null
  return modules.value.find((m) => m.id === activeId.value) ?? modules.value[0]
})

function selectModule(id: string) {
  activeId.value = id
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const toneDot: Record<Module['statusTone'], string> = {
  good: 'bg-emerald-500',
  idle: 'bg-muted-foreground/40',
  info: 'bg-blue-500',
  alert: 'bg-red-500',
}

const toneText: Record<Module['statusTone'], string> = {
  good: 'text-emerald-600 dark:text-emerald-400',
  idle: 'text-muted-foreground',
  info: 'text-blue-600 dark:text-blue-400',
  alert: 'text-red-600 dark:text-red-400',
}

const statToneText: Record<NonNullable<Stat['tone']>, string> = {
  default: 'text-foreground',
  warn: 'text-amber-600 dark:text-amber-400',
  good: 'text-emerald-600 dark:text-emerald-400',
  alert: 'text-red-600 dark:text-red-400',
}
</script>

<template>
  <section class="px-6 min-h-screen py-8">
    <div class="mx-auto max-w-7xl">
      <div class="mb-6 flex items-baseline justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold tracking-tight text-foreground">
            Integrated Enterprise Suite
          </h2>
          <p class="mt-1 text-sm text-muted-foreground">
            Select a department module to mount its database, telemetry, and controls.
          </p>
        </div>
      </div>

      <div v-if="isLoading" class="p-12 text-center text-muted-foreground">
        Loading enterprise modules...
      </div>

      <div v-else class="grid overflow-hidden lg:grid-cols-[420px_1fr]">
        
        <div class="border-b border-border p-4 lg:border-b-0 lg:border-r">
          <p class="mb-3 px-2 font-mono text-[10px] tracking-widest text-muted-foreground">
            AVAILABLE SUBSYSTEMS
          </p>
          <div class="relative space-y-7">
            <div class="absolute bottom-2 left-[7px] top-2 w-px bg-border" aria-hidden="true" />

            <button
              v-for="mod in modules"
              :key="mod.id"
              class="group relative flex w-full items-center gap-3 rounded-lg py-2.5 pl-3 pr-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              :class="activeId === mod.id ? 'bg-accent' : 'hover:bg-accent/50'"
              @click="selectModule(mod.id)"
            >
              <span
                class="absolute -left-[13px] h-2.5 w-2.5 rounded-full ring-4 ring-card"
                :class="[toneDot[mod.statusTone], activeId === mod.id && mod.statusTone === 'good' ? 'animate-pulse' : '']"
                aria-hidden="true"
              />

              <component
                :is="mod.icon"
                class="h-4 w-4 shrink-0"
                :class="activeId === mod.id ? 'text-foreground' : 'text-muted-foreground'"
              />
              <div class="min-w-0 flex-1">
                <p class="truncate font-semibold text-md text-foreground">{{ mod.name }}</p>
                <p class="font-mono text-[11px]" :class="toneText[mod.statusTone]">{{ mod.status }}</p>
              </div>
              <ChevronRight
                class="h-4 w-4 shrink-0 transition-transform"
                :class="activeId === mod.id ? 'translate-x-0.5 text-foreground' : 'text-muted-foreground/50'"
              />
            </button>
          </div>
        </div>

        <!-- Detail panel -->
        <div v-if="activeModule" class="flex flex-col p-6 pl-7">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span class="inline-block rounded bg-blue-500/10 px-2 py-1 font-mono text-[10px] font-semibold tracking-widest text-blue-600 dark:text-blue-400">
                {{ activeModule.badge }}
              </span>
              <h3 class="mt-2 text-2xl font-bold text-foreground">{{ activeModule.title }}</h3>
            </div>
            <div class="text-right font-mono text-xs text-muted-foreground">
              <p>NODE <span class="font-semibold text-foreground">{{ activeModule.dbNode }}</span></p>
              <p class="mt-1 flex items-center justify-end gap-1.5 text-emerald-600 dark:text-emerald-400">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {{ activeModule.syncStatus }}
              </p>
            </div>
          </div>

          <div class="my-5 border-t border-border" />

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div
              v-for="stat in activeModule.stats"
              :key="stat.label"
              class="rounded-lg border border-border bg-muted/40 p-4"
            >
              <p class="text-xs text-muted-foreground">{{ stat.label }}</p>
              <p class="mt-2 font-mono text-2xl font-bold" :class="statToneText[stat.tone ?? 'default']">
                {{ stat.value }}
              </p>
            </div>
            <div class="rounded-lg border border-border bg-muted/40 p-4">
              <p class="text-xs text-muted-foreground">System operations</p>
              <button
                class="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <RefreshCw class="h-4 w-4" />
                {{ activeModule.actionLabel }}
              </button>
            </div>
          </div>

          <p class="mb-3 mt-8 font-mono text-[11px] tracking-widest text-muted-foreground">
            LAUNCH WORKSPACE TERMINALS
          </p>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <!-- FIXED: Missing <a> tag opening bracket here -->
            <a
              v-for="term in activeModule.terminals"
              :key="term.label"
              href="#"
              class="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm font-medium text-foreground transition hover:bg-accent"
            >
              <span class="flex items-center gap-2">
                <component :is="term.icon" class="h-4 w-4 text-blue-600 dark:text-blue-400" />
                {{ term.label }}
              </span>
              <ExternalLink class="h-4 w-4 text-muted-foreground" />
            </a>
          </div>

          <div class="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 font-mono text-[11px] text-muted-foreground">
            <span class="flex items-center gap-2">
              <Terminal class="h-3.5 w-3.5" />
              Operations terminal verified under SSL protocol layer.
            </span>
            <button class="rounded-md border border-border bg-muted/40 px-3 py-2 font-sans font-semibold text-foreground transition hover:bg-accent">
              Master infrastructure specs
            </button>
          </div>
        </div>
      </div>
    </div>

    <button
      class="fixed bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:opacity-90"
      aria-label="Scroll to top"
      @click="scrollToTop"
    >
      <ArrowUp class="h-5 w-5" />
    </button>
  </section>
</template>