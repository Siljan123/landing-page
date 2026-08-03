<script setup lang="ts">
import { AlertCircle } from 'lucide-vue-next'
</script>

<template>
  <Alert variant="default" class="bg-primary/5 border-primary/20">
    <AlertCircle class="size-4 text-primary" />
    <AlertTitle class="text-xs font-semibold text-foreground">Municipal Advisory</AlertTitle>
    <AlertDescription class="text-xs text-muted-foreground">
      Online tax assessments for Q3 2026 are now open. Early filers receive a 10% discount on Real Property Tax.
    </AlertDescription>
  </Alert>
</template>
