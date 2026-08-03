<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { Component } from 'vue'
import {
  Search,
  FileText,
  CreditCard,
  Briefcase,
  BookOpen,
  Users,
  Award,
  MapPin,
  Calendar,
  Building,
  HelpCircle,
  ShieldAlert,
  ArrowRight
} from 'lucide-vue-next'

const searchQuery = ref('')
const isDropdownOpen = ref(false)
const searchContainerRef = ref<HTMLElement | null>(null)
const model = ref(['wew','wwww'])
interface SearchableItem {
  label: string
  category?: string
  icon: Component
  link: string
}

const popularServices: SearchableItem[] = [
  { label: 'Civil Registry', category: 'Services', icon: FileText, link: '/services/online-civil-registry' },
  { label: 'Pay Property Tax', category: 'Services', icon: CreditCard, link: '/services/taxation-payments' },
  { label: 'Register Business (BOSS)', category: 'Business', icon: Briefcase, link: '/business/business-one-stop-shop' },
  { label: "Citizen's Charter", category: 'Good Governance', icon: BookOpen, link: '/good-governance/citizens-charter' },
]

const allRoutesAndServices: SearchableItem[] = [
  ...popularServices,
  { label: 'Elected Officials', category: 'Good Governance', icon: Users, link: '/good-governance/elected-officials' },
  { label: 'Ordinances & Executive Orders', category: 'Good Governance', icon: FileText, link: '/good-governance/ordinances-executive-orders' },
  { label: 'Bids and Awards Committee', category: 'Good Governance', icon: Award, link: '/good-governance/bids-and-awards-committee' },
  { label: 'History & Heritage', category: 'LGU Profile', icon: BookOpen, link: '/lgu-profile/history-heritage' },
  { label: 'Quick Facts & Demographics', category: 'LGU Profile', icon: FileText, link: '/lgu-profile/quick-facts' },
  { label: 'Organizational Structure', category: 'LGU Profile', icon: Users, link: '/lgu-profile/organizational-structure' },
  { label: 'Barangay Directory', category: 'LGU Profile', icon: MapPin, link: '/lgu-profile/barangay-directory' },
  { label: 'Destinations & Landmarks', category: 'Tourism', icon: MapPin, link: '/tourism/destinations-landmarks' },
  { label: 'Festival & Events', category: 'Tourism', icon: Calendar, link: '/tourism/festival-events' },
  { label: 'Where to Stay & Eat', category: 'Tourism', icon: Building, link: '/tourism/where-to-stay-eat' },
  { label: "Traveler's Toolkit", category: 'Tourism', icon: HelpCircle, link: '/tourism/travelers-toolkit' },
  { label: 'Permits & Licensing', category: 'Business', icon: FileText, link: '/business/permits-licensing' },
  { label: 'Investment Profile', category: 'Business', icon: Briefcase, link: '/business/investment-profile' },
  { label: 'Careers & Job Vacancies', category: 'Business', icon: Users, link: '/business/careers-job-vacancies' },
  { label: 'Health & Social Welfare', category: 'Services', icon: FileText, link: '/services/health-social-welfare' },
  { label: 'Advisories & Emergency Services', category: 'Services', icon: ShieldAlert, link: '/services/advisories-emergency-services' },
]

const filteredResults = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return []
  return allRoutesAndServices.filter(item =>
    item.label.toLowerCase().includes(query) ||
    item.category?.toLowerCase().includes(query) ||
    item.link.toLowerCase().includes(query)
  )
})

function selectItem(item: SearchableItem) {
  isDropdownOpen.value = false
  searchQuery.value = item.label
  navigateTo(item.link)
}

function handleSearch() {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return

  const match = filteredResults.value[0] || allRoutesAndServices.find(service =>
    service.label.toLowerCase().includes(query)
  )

  isDropdownOpen.value = false

  if (match) {
    navigateTo(match.link)
  } else {
    // no exact match — fallback to a search results page
    navigateTo(`/search?q=${encodeURIComponent(query)}`)
  }
}

function handleTagClick(tag: SearchableItem) {
  navigateTo(tag.link)
}

function handleClickOutside(event: MouseEvent) {
  if (searchContainerRef.value && !searchContainerRef.value.contains(event.target as Node)) {
    isDropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<template>
  <section
    class="relative overflow-hidden bg-gradient-to-br min-h-[750px] from-blue-900 via-[#0d1230] to-black w-full px-8 py-20 text-center"
  >
    <!-- dotted background pattern -->
    <div
      class="pointer-events-none absolute inset-0 opacity-20"
      style="
        background-image: radial-gradient(circle, rgba(255, 255, 255, 0.4) 1px, transparent 1px);
        background-size: 22px 22px;
      "
    />

    <div class="relative mx-auto max-w-3xl mt-15 p-5 top-0">
      <h1 class="text-4xl font-extrabold text-white sm:text-5xl">How can we help you today?</h1>

      <p class="mx-auto mt-4 max-w-7xl text-base text-slate-300 sm:text-lg">
        Access local government services, explore direct updates, transparent governance models, and
        dynamic community pathways.
      </p>

      <div ref="searchContainerRef" class="mx-auto mt-8 max-w-2xl relative">
        <div class="relative">
          <Search class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search services (e.g., Pay Real Property Tax, Apply for Business Permit)..."
            class="w-full rounded-full bg-white py-4 pl-12 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-lg"
            @focus="isDropdownOpen = true"
            @input="isDropdownOpen = true"
            @keyup.enter="handleSearch"
          />
        </div>

        <!-- Dropdown menu with route tags -->
        <div
          v-if="isDropdownOpen && searchQuery.trim() && filteredResults.length > 0"
          class="absolute left-0 right-0 top-full mt-2 z-50 overflow-hidden rounded-2xl bg-white/95 backdrop-blur-md p-2 shadow-2xl border border-slate-200/80 text-left transition-all duration-200"
        >
          <div class="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between border-b border-slate-100 mb-1">
            <span>Suggested Routes & Tags</span>
            <span class="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{{ filteredResults.length }} tag(s)</span>
          </div>
          <ul class="max-h-64 overflow-y-auto space-y-1 py-1">
            <li
              v-for="item in filteredResults"
              :key="item.label"
              @click="selectItem(item)"
              class="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 hover:bg-blue-50/80 cursor-pointer transition-all"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <component :is="item.icon" class="h-4 w-4" />
                </div>
                <div class="truncate">
                  <div class="text-sm font-medium text-slate-800 group-hover:text-blue-600 transition-colors truncate">
                    {{ item.label }}
                  </div>
                  <div v-if="item.category" class="text-xs text-slate-400 truncate">
                    {{ item.category }}
                  </div>
                </div>
              </div>

              <!-- Tag badge showing route -->
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-mono font-medium text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                  {{ item.link }}
                </span>
                <ArrowRight class="h-4 w-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </div>
            </li>
          </ul>
        </div>

        <div
          v-else-if="isDropdownOpen && searchQuery.trim() && filteredResults.length === 0"
          class="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-2xl border border-slate-200/80 text-left text-sm text-slate-500"
        >
          No matching routes found for "<span class="font-semibold text-slate-700">{{ searchQuery }}</span>"
        </div>
      </div>

      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        <span class="text-sm text-slate-400">Popular:</span>
        <button
          v-for="tag in popularServices"
          :key="tag.label"
          @click="handleTagClick(tag)"
          class="flex items-center gap-2 rounded-full border border-slate-600/50 bg-slate-800/40 px-4 py-2 text-sm font-medium text-blue-300 transition hover:bg-slate-700/50"
        >
          <component :is="tag.icon" class="h-4 w-4" />
          {{ tag.label }}
        </button>
      </div>
    </div>
  </section>
</template>
