<script setup lang="ts">
import AppHeader from './AppHeader.vue'

defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <AppHeader :title="title" :description="description" />
</template>
