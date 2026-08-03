<script setup lang="ts">
import { SidebarProvider, SidebarInset } from '~~/shared/components/ui/sidebar'
import AppSidebar from './AppSidebar.vue'
import AppHeader from './AppHeader.vue'
import Main from './Main.vue'

defineProps<{
  title?: string
  subtitle?: string
}>()
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <AppHeader :title="title" />
      <Main :title="title" :subtitle="subtitle">
        <slot />
      </Main>
    </SidebarInset>
  </SidebarProvider>
</template>
