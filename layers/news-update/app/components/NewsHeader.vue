<script setup lang="ts">
import { Plus, Newspaper, RefreshCw } from 'lucide-vue-next'

defineProps<{
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'refresh'): void
  (e: 'open-add'): void
}>()
</script>

<template>
  <Card class="relative overflow-hidden border-border bg-gradient-to-br from-primary/95 via-primary to-primary/80 text-primary-foreground p-6 sm:p-10 shadow-xl">
    <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div class="flex flex-col gap-3">
        <div class="inline-flex items-center gap-2">
          <Badge class="bg-primary-foreground/20 text-primary-foreground border-transparent backdrop-blur-md px-3 py-1 font-medium text-xs">
            <Newspaper class="size-3.5 mr-1.5" />
            LGU Updates Management
          </Badge>
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
          News & Official Bulletins
        </h1>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <Button
          variant="outline"
          class="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 backdrop-blur-md gap-2"
          @click="emit('refresh')"
          :disabled="loading"
        >
          <RefreshCw class="size-4" :class="{ 'animate-spin': loading }" />
          Refresh Feed
        </Button>

        <Button
          class="bg-background text-foreground hover:bg-background/90 font-semibold shadow-lg gap-2 cursor-pointer"
          @click="emit('open-add')"
        >
          <Plus data-icon="inline-start" class="size-4" />
          Publish News
        </Button>
      </div>
    </div>
  </Card>
</template>
