<script setup lang="ts">
import { ref } from 'vue'
import { 
  TrendingUp, 
  Trophy, 
  Check, 
  ArrowUpRight, 
  FileText,
  Download,
  Info,
  Briefcase,
  Cake
} from 'lucide-vue-next'

const tabs = [
  { key: 'memos', label: 'Memos & Directives' },
  { key: 'vacant', label: 'Vacant Plantilla' },
  { key: 'promotions', label: 'Promotions & Awards' },
  { key: 'celebrants', label: 'July Celebrants' },
]

const activeTab = ref('promotions')

const promotionsAndAwards = [
  {
    type: 'PLANTILLA PROMOTION',
    icon: TrendingUp,
    name: 'Diana Rose P. Santos',
    detail: 'Promoted to: Chief Administrative Officer (SG-24)',
    meta: "Effective: July 01, 2026",
  },
  {
    type: 'SERVICE MILESTONE AWARD',
    icon: Trophy,
    name: 'Benjamin K. Arnaldo',
    detail: '25 Years of Exemplary Public Service Dedication',
    meta: "Assigned: Assessor's Office",
  },
]

const memosList = [
  { id: 1, title: 'Guidelines on the Grant of Mid-Year Bonus FY 2026', date: 'June 15, 2026', size: '1.2 MB' },
  { id: 2, title: 'Office Memorandum No. 45: Updated Attendance Policy', date: 'June 02, 2026', size: '850 KB' },
  { id: 3, title: 'Directive on the Use of the New HR Portal', date: 'May 28, 2026', size: '2.4 MB' },
]

const vacantList = [
  { id: 1, position: 'Information Technology Officer I', sg: 'SG-19', department: 'Management Information System', deadline: 'August 15, 2026' },
  { id: 2, position: 'Administrative Aide VI (Clerk III)', sg: 'SG-6', department: 'Human Resource Management Office', deadline: 'August 10, 2026' },
]

const celebrantsList = [
  { id: 1, name: 'Maria C. Santos', date: 'July 14', department: 'Accounting Department' },
  { id: 2, name: 'Juan T. Dela Cruz', date: 'July 22', department: 'Engineering Office' },
  { id: 3, name: 'Elena R. Bautista', date: 'July 30', department: 'Mayor\'s Office' },
]
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-6 md:p-12 font-sans">
    
    <div class="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
      
      <!-- Left Sidebar -->
      <div class="lg:col-span-5 pt-8 lg:pr-8">
        <h1 class="text-4xl md:text-5xl font-medium tracking-tight leading-[1.15] mb-6">
          Human Resource Bulletin<br class="hidden lg:block" />
          for employees & staff
        </h1>
        
        <ul class="space-y-4 mb-10">
          <li class="flex items-center gap-3">
            <Check class="h-5 w-5 shrink-0" stroke-width="2.5" />
            <span>Latest internal Memos and Directives</span>
          </li>
          <li class="flex items-center gap-3">
            <Check class="h-5 w-5 shrink-0" stroke-width="2.5" />
            <span>Real-time Vacant Plantilla postings</span>
          </li>
          <li class="flex items-center gap-3">
            <Check class="h-5 w-5 shrink-0" stroke-width="2.5" />
            <span>Staff Promotions and Milestone Awards</span>
          </li>
          <li class="flex items-center gap-3">
            <Check class="h-5 w-5 shrink-0" stroke-width="2.5" />
            <span>Monthly Celebrants and announcements</span>
          </li>
        </ul>

        <button class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border hover:bg-opacity-50 transition-all text-sm font-semibold shadow-sm">
          Employee Handbook
          <ArrowUpRight class="h-4 w-4" />
        </button>
      </div>

      <!-- Right Content Area -->
      <div class="lg:col-span-7 w-full h-auto">
        
        <!-- Tab Navigation -->
        <div class="flex flex-wrap items-center gap-1.5 mb-6 p-1.5 rounded-sm border-t-[4px] border-r-[8px] p-4">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            @click="activeTab = tab.key"
            class="px-4 py-2 rounded-sm text-sm font-medium transition-all duration-200 ease-in-out"
            :class="activeTab === tab.key 
              ? 'shadow-sm bg-red-700 text-white' 
              : ''"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Content Container -->
        <div class="border-b-[10px] border-l-[5px] overflow-hidden flex flex-col min-h-[400px]">
          <div class="p-6 md:p-8 flex-1">
            
            <!-- PROMOTIONS TAB -->
            <div v-if="activeTab === 'promotions'" class="gap-4 grid grid-cols-1 sm:grid-cols-2">
              <div 
                v-for="item in promotionsAndAwards" 
                :key="item.name"
                class="group flex flex-col p-5 rounded-xl border hover:shadow-md transition-all"
              >
                <div class="h-12 w-12 rounded-xl flex items-center justify-center mb-4">
                  <component :is="item.icon" class="h-6 w-6" />
                </div>
                <div class="flex-1 mb-4">
                  <span class="text-[11px] font-bold tracking-wider uppercase">
                    {{ item.type }}
                  </span>
                  <h3 class="font-semibold text-lg mt-1 mb-0.5">
                    {{ item.name }}
                  </h3>
                  <p class="text-sm">
                    {{ item.detail }}
                  </p>
                </div>
                <div class="mt-auto">
                  <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border">
                    {{ item.meta }}
                  </span>
                </div>
              </div>
            </div>

            <!-- MEMOS TAB -->
            <div v-else-if="activeTab === 'memos'" class="space-y-3">
              <div 
                v-for="memo in memosList" 
                :key="memo.id"
                class="flex items-center justify-between p-4 rounded-sm border hover:shadow-sm transition-all cursor-pointer group"
              >
                <div class="flex items-center gap-4">
                  <div class="h-10 w-10 rounded-lg flex items-center justify-center shrink-0 border">
                    <FileText class="h-5 w-5" />
                  </div>
                  <div>
                    <h3 class="font-medium transition-colors">{{ memo.title }}</h3>
                    <p class="text-xs mt-0.5">PDF Document • {{ memo.size }} • Posted: {{ memo.date }}</p>
                  </div>
                </div>
                <button class="h-8 w-8 rounded-full flex items-center justify-center hover:opacity-70 transition-colors">
                  <Download class="h-4 w-4" />
                </button>
              </div>
            </div>

            <!-- VACANT PLANTILLA TAB -->
            <div v-else-if="activeTab === 'vacant'" class="space-y-6">
              <!-- Info Notice -->
              <div class="flex gap-3 border p-4 rounded-sm">
                <Info class="h-5 w-5 shrink-0 mt-0.5" />
                <p class="text-sm leading-relaxed">
                  <strong>Definition:</strong> A vacant Plantilla Position refers to an officially authorized, fully budgeted permanent job slot in a government agency that currently has no assigned occupant and is open for recruitment.
                </p>
              </div>

              <!-- Vacancies List -->
              <div class="space-y-3">
                <div 
                  v-for="job in vacantList" 
                  :key="job.id"
                  class="p-5 rounded-sm border hover:shadow-sm transition-all"
                >
                  <div class="flex items-start justify-between gap-4">
                    <div class="flex gap-4">
                      <div class="h-10 w-10 rounded-lg flex items-center justify-center shrink-0 mt-1 border">
                        <Briefcase class="h-5 w-5" />
                      </div>
                      <div>
                        <h3 class="font-bold">{{ job.position }}</h3>
                        <p class="text-sm mt-0.5">{{ job.department }}</p>
                        <div class="flex items-center gap-3 mt-3">
                          <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border">
                            {{ job.sg }}
                          </span>
                          <span class="text-xs">
                            Deadline: {{ job.deadline }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button class="px-4 py-1.5 rounded-full border text-xs font-medium hover:opacity-80 transition-colors">
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- CELEBRANTS TAB -->
            <div v-else-if="activeTab === 'celebrants'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                v-for="person in celebrantsList" 
                :key="person.id"
                class="flex flex-col items-center p-5 rounded-sm border text-center hover:shadow-sm transition-all"
              >
                <div class="h-16 w-16 rounded-md border-2 flex items-center justify-center mb-3">
                  <Cake class="h-7 w-7" />
                </div>
                <h3 class="font-semibold">{{ person.name }}</h3>
                <p class="text-xs font-medium mt-1">{{ person.date }}</p>
                <p class="text-xs mt-2">{{ person.department }}</p>
              </div>
            </div>

            <!-- FALLBACK -->
            <div v-else class="h-full w-full flex flex-col items-center justify-center space-y-4 py-16">
              <FileText class="h-12 w-12" stroke-width="1" />
              <p class="text-sm font-mono">
                // Fetching records for {{ tabs.find(t => t.key === activeTab)?.label }}...
              </p>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  </div>
</template>