<script setup lang="ts">
const isLargeText = ref(false)
const isMobileMenuOpen = ref(false)

function toggleTextSize() {
  isLargeText.value = !isLargeText.value
  if (isLargeText.value) {
    document.documentElement.classList.add('large-text')
  } else {
    document.documentElement.classList.remove('large-text')
  }
}

onMounted(() => {
  isLargeText.value = document.documentElement.classList.contains('large-text')
})

interface SubItem {
  label: string
  href: string
}

interface NavItem {
  label: string
  href: string
  items: SubItem[]
}

const navItems: NavItem[] = [
  {
    label: 'LGU Profile',
    href: '/lgu-profile',
    items: [
      { label: 'History & Heritage', href: '/lgu-profile/history-heritage' },
      { label: 'Quick Facts & Demographics', href: '/lgu-profile/quick-facts' },
      { label: 'Organizational Structure', href: '/lgu-profile/organizational-structure' },
      { label: 'Barangay Directory', href: '/lgu-profile/barangay-directory' },
    ],
  },
  {
    label: 'Good Governance',
    href: '/good-governance',
    items: [
      { label: 'Elected Officials', href: '/good-governance/elected-officials' },
      { label: 'Ordinances & Executive Orders', href: '/good-governance/ordinances-executive-orders' },
      { label: 'Bids and Awards Committee', href: '/good-governance/bids-and-awards-committee' },
      { label: "Citizen's Charter", href: '/good-governance/citizens-charter' },
    ],
  },
  {
    label: 'Tourism',
    href: '/tourism',
    items: [
      { label: 'Destinations & Landmarks', href: '/tourism/destinations-landmarks' },
      { label: 'Festival & Events', href: '/tourism/festival-events' },
      { label: 'Where to Stay & Eat', href: '/tourism/where-to-stay-eat' },
      { label: "Traveler's Toolkit", href: '/tourism/travelers-toolkit' },
    ],
  },
  {
    label: 'Business',
    href: '/business',
    items: [
      { label: 'Business One-Stop Shop (BOSS)', href: '/business/business-one-stop-shop' },
      { label: 'Permits & Licensing', href: '/business/permits-licensing' },
      { label: 'Investment Profile', href: '/business/investment-profile' },
      { label: 'Careers & Job Vacancies', href: '/business/careers-job-vacancies' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    items: [
      { label: 'Online Civil Registry', href: '/services/online-civil-registry' },
      { label: 'Taxation & Payments', href: '/services/taxation-payments' },
      { label: 'Health & Social Welfare', href: '/services/health-social-welfare' },
      { label: 'Advisories & Emergency Services', href: '/services/advisories-emergency-services' },
    ],
  },
]

const route = useRoute()

function isNavItemActive(item: NavItem) {
  if (route.path === item.href || (item.href !== '/' && route.path.startsWith(item.href))) {
    return true
  }
  return item.items.some(sub => route.path === sub.href || route.path.startsWith(sub.href))
}

function isSubItemActive(sub: SubItem) {
  return route.path === sub.href || route.path.startsWith(sub.href)
}

const openMenu = ref<string | null>(null)
function toggleMenu(label: string) {
  openMenu.value = openMenu.value === label ? null : label
}

const openMobileMenu = ref<string | null>(null)
function toggleMobileSubmenu(label: string) {
  openMobileMenu.value = openMobileMenu.value === label ? null : label
}
function closeMobileMenu() {
  isMobileMenuOpen.value = false
  openMobileMenu.value = null
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] transition-colors duration-300"
  >
    <div class="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-24 lg:py-4">
      <!-- Logo + Title -->
      <NuxtLink to="/" class="flex items-center md:px-10 gap-2 sm:gap-3 group">
        <div
          class="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs sm:text-sm font-extrabold text-white group-hover:bg-blue-700 transition"
        >
          LGU
        </div>
        <div class="leading-tight">
          <p class="hidden sm:block text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            REPUBLIC OF THE PHILIPPINES
          </p>
          <p class="hidden sm:block text-sm sm:text-lg font-extrabold text-slate-900 dark:text-white">
            MUNICIPALITY OF SAN FRANCISCO
          </p>
        </div>
      </NuxtLink>

      <!-- Desktop nav links -->
      <nav class="hidden items-center gap-1 lg:flex">
        <div
          v-for="item in navItems"
          :key="item.label"
          class="relative"
          @mouseenter="openMenu = item.label"
          @mouseleave="openMenu = null"
        >
          <NuxtLink
            :to="item.href"
            class="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200"
            :class="
              isNavItemActive(item)
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400 font-semibold shadow-xs ring-1 ring-blue-500/20'
                : 'text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
            "
          >
            <span>{{ item.label }}</span>
            <svg
              class="h-4 w-4 transition-transform duration-200"
              :class="openMenu === item.label ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </NuxtLink>

          <div
            v-if="openMenu === item.label"
            class="absolute left-0 top-full z-50 min-w-[230px] rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-1.5 shadow-xl"
          >
            <NuxtLink
              v-for="sub in item.items"
              :key="sub.label"
              :to="sub.href"
              class="flex items-center justify-between px-4 py-2.5 text-sm transition-colors rounded-md mx-1"
              :class="
                isSubItemActive(sub)
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-blue-600 dark:hover:text-blue-400'
              "
              @click="openMenu = null"
            >
              <span>{{ sub.label }}</span>
              <span
                v-if="isSubItemActive(sub)"
                class="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"
              />
            </NuxtLink>
          </div>
        </div>
      </nav>

      <!-- Right side actions -->
      <div class="flex items-center gap-1.5 sm:gap-3">
        <div class="hidden sm:block lg:justify-end">
          <ThemeModeSwitcher />
        </div>

        <button
          class="hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-300 transition hover:bg-slate-100 dark:hover:bg-slate-800"
          :class="
            isLargeText
              ? 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
              : ''
          "
          aria-label="Accessibility options"
          @click="toggleTextSize"
        >
          <Icon name="lucide:accessibility" size="24" />
        </button>

        <NuxtLink
          to="/services/advisories-emergency-services"
          class="flex items-center gap-2 rounded-md bg-red-600 px-2.5 py-2 sm:px-4 text-xs sm:text-sm font-bold text-white transition hover:bg-red-700"
        >
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" />
            <path d="M12 8v5M12 16h.01" />
          </svg>
          <span class="hidden sm:inline">EMERGENCY</span>
        </NuxtLink>

        <!-- Hamburger / bar menu (mobile & tablet only) -->
        <button
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          aria-label="Toggle menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg v-if="!isMobileMenuOpen" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile nav drawer -->
    <div
      v-if="isMobileMenuOpen"
      class="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] px-4 py-3 lg:hidden max-h-[calc(100vh-64px)] overflow-y-auto"
    >
      <div v-for="item in navItems" :key="item.label" class="border-b border-slate-100 dark:border-slate-800 last:border-b-0">
        <div class="flex items-center justify-between py-3">
          <NuxtLink
            :to="item.href"
            class="text-sm font-bold transition-colors"
            :class="
              isNavItemActive(item)
                ? 'text-blue-600 dark:text-blue-400 font-extrabold'
                : 'text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400'
            "
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </NuxtLink>
          <button
            class="p-1 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            @click="toggleMobileSubmenu(item.label)"
          >
            <svg
              class="h-4 w-4 transition-transform"
              :class="openMobileMenu === item.label ? 'rotate-180' : ''"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
        <div v-if="openMobileMenu === item.label" class="pb-2 pl-3 space-y-1">
          <NuxtLink
            v-for="sub in item.items"
            :key="sub.label"
            :to="sub.href"
            class="flex items-center justify-between py-1.5 px-2.5 rounded-md text-sm transition-colors"
            :class="
              isSubItemActive(sub)
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400'
            "
            @click="closeMobileMenu"
          >
            <span>{{ sub.label }}</span>
            <span
              v-if="isSubItemActive(sub)"
              class="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"
            />
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile-only utility actions -->
      <div class="flex items-center justify-between pt-3">
        <ThemeModeSwitcher />
        <button
          class="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-300"
          :class="
            isLargeText
              ? 'bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
              : ''
          "
          aria-label="Accessibility options"
          @click="toggleTextSize"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="4" r="1.5" fill="currentColor" stroke="none" />
            <path d="M4 8l8 1 8-1M12 9v4l3 8M12 13l-3 8" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>