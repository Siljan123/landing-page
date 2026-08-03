<script setup lang="ts">
import { ShieldCheck, HelpCircle } from 'lucide-vue-next'
import { Separator } from '~~/shared/components/ui/separator'

defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <main class="flex flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8 min-w-0">
    <div class="flex-1 w-full min-w-0">
      <slot />
    </div>
  </main>
</template>
