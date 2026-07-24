<script setup lang="ts">
import { ref } from 'vue'
import { Search, FileText, CreditCard, Briefcase, BookOpen } from 'lucide-vue-next'

const searchQuery = ref('')
interface PopularTag {
  label: string
  icon: Component
  link: string
}
const popularServices = [
  { label: 'Civil Registry', icon: FileText, link: '/good-governance/citizens-charter'},
  { label: 'Pay Property Tax', icon: CreditCard,link: '/good-governance/citizens-charter' },
  { label: 'Register Business (BOSS)', icon: Briefcase,link: '/good-governance/citizens-charter' },
  { label: "Citizen's Charter", icon: BookOpen,link: '/good-governance/citizens-charter' },
]

function handleSearch() {
  // hook up to router / service search logic
  console.log('searching for:', searchQuery.value)
}

function handleTagClick (tag:PopularTag){
  navigateTo(tag.link)
}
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

      <div class="mx-auto mt-8 max-w-2xl">
        <div class="relative">
          <Search class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search services (e.g., Pay Real Property Tax, Apply for Business Permit)..."
            class="w-full rounded-full bg-white py-4 pl-12 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            @keyup.enter="handleSearch"
          />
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
