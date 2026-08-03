<script setup lang="ts">
import { Calendar } from 'lucide-vue-next'
import type { NewsUpdate } from '../types/news'

defineProps<{
  open: boolean
  item: NewsUpdate | null
  formatDate: (dateStr?: string) => string
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
}>()
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-4xl p-0 overflow-hidden bg-card border-border">
      <DialogHeader class="p-4 border-b border-border flex flex-col gap-1">
        <DialogTitle class="text-lg font-bold text-foreground">
          {{ item?.title }}
        </DialogTitle>
        <DialogDescription class="text-xs text-muted-foreground flex items-center gap-2">
          <Calendar class="size-3.5" />
          Published: {{ formatDate(item?.created_at) }}
        </DialogDescription>
      </DialogHeader>

      <div v-if="item?.image_url" class="relative bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
        <img
          :src="item.image_url"
          :alt="item.title"
          class="w-full max-h-[70vh] object-contain mx-auto"
        />
      </div>

      <div class="p-6 flex flex-col gap-2 bg-card">
        <p class="text-sm text-foreground whitespace-pre-line leading-relaxed">
          {{ item?.content }}
        </p>
      </div>
    </DialogContent>
  </Dialog>
</template>
