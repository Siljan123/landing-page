<script setup lang="ts">
import { ShieldCheck, UserCheck, FileText, Gavel, BookOpen, ArrowRight } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

const subPages = [
  {
    title: 'Elected Officials',
    description: 'Profiles and executive / legislative responsibilities of municipal officials.',
    href: '/good-governance/elected-officials',
    icon: UserCheck
  },
  {
    title: 'Ordinances & Executive Orders',
    description: 'Archive and public access to municipal ordinances, resolutions, and executive directives.',
    href: '/good-governance/ordinances-executive-orders',
    icon: FileText
  },
  {
    title: 'Bids and Awards Committee (BAC)',
    description: 'Transparent procurement notices, invitation to bid, bidding documents, and awarded contracts.',
    href: '/good-governance/bids-and-awards-committee',
    icon: Gavel
  },
  {
    title: "Citizen's Charter",
    description: 'Service standards, requirements, processing fees, and turnaround times for municipal transactions.',
    href: '/good-governance/citizens-charter',
    icon: BookOpen
  }
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <div class="bg-gradient-to-r from-blue-900 via-slate-900 to-blue-950 px-4 py-12 text-white sm:px-6 lg:px-24">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          <span>Home</span>
          <span>/</span>
          <span>Good Governance</span>
        </div>
        <div class="flex items-center gap-3 mb-2">
          <ShieldCheck class="h-8 w-8 text-blue-400 shrink-0" />
          <h1 class="text-3xl font-extrabold sm:text-4xl">Good Governance</h1>
        </div>
        <p class="mt-2 max-w-3xl text-sm sm:text-base text-slate-300">
          Upholding transparency, public accountability, rule of law, and citizen-first service delivery.
        </p>
      </div>
    </div>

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
