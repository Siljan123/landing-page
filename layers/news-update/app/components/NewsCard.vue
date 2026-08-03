<script setup lang="ts">
import { Image as ImageIcon, Maximize2, Calendar, Edit3, Trash2, Loader2 } from 'lucide-vue-next'
import type { NewsUpdate } from '../types/news'

defineProps<{
  item: NewsUpdate
  deletingId?: number | null
  formatDate: (dateStr?: string) => string
}>()

const emit = defineEmits<{
  (e: 'openLightbox', item: NewsUpdate): void
  (e: 'openEdit', item: NewsUpdate): void
  (e: 'openDelete', id: number): void
}>()
</script>

<template>
  <Card class="bg-card border-border shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group">
    <!-- Card Image Top Header -->
    <div class="relative h-52 bg-muted overflow-hidden flex items-center justify-center">
      <NuxtImg
        v-if="item.image_url"
        :src="item.image_url"
        :alt="item.title"
        class="size-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div v-else class="flex flex-col items-center justify-center text-muted-foreground gap-1">
        <ImageIcon class="size-10 stroke-1 opacity-50" />
        <span class="text-xs">No Cover Attached</span>
      </div>

      <!-- Lightbox Zoom Icon -->
      <Button
        v-if="item.image_url"
        variant="secondary"
        size="icon"
        class="absolute top-3 left-3 rounded-full backdrop-blur-md bg-background/80 hover:bg-background shadow-md size-8"
        title="Enlarge Image"
        @click="emit('openLightbox', item)"
      >
        <Maximize2 class="size-3.5" />
      </Button>

      <!-- Date Badge -->
      <Badge variant="secondary" class="absolute bottom-3 right-3 backdrop-blur-md bg-background/80 text-foreground font-medium text-[11px]">
        <Calendar class="size-3 mr-1" />
        {{ formatDate(item.created_at) }}
      </Badge>
    </div>

    <!-- Card Content Body -->
    <CardContent class="p-6 flex-1 flex flex-col gap-3">
      <h3 class="text-xl font-bold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
        {{ item.title }}
      </h3>
      <p class="text-sm text-muted-foreground line-clamp-4 whitespace-pre-line leading-relaxed">
        {{ item.content }}
      </p>
    </CardContent>

    <Separator class="my-0" />

    <!-- Card Footer Actions -->
    <CardFooter class="px-6 py-3 bg-muted/30 flex items-center justify-between">
      <span class="text-xs text-muted-foreground font-mono">
        ID: #{{ item.id }}
      </span>

      <div class="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          class="h-8 px-2.5 text-muted-foreground hover:text-primary"
          @click="emit('openEdit', item)"
        >
          <Edit3 class="size-3.5 mr-1" />
          Edit
        </Button>

        <Button
          variant="ghost"
          size="sm"
          class="h-8 px-2.5 text-muted-foreground hover:text-destructive"
          @click="item.id && emit('openDelete', item.id)"
          :disabled="deletingId === item.id"
        >
          <Loader2 v-if="deletingId === item.id" class="size-3.5 animate-spin text-destructive" />
          <Trash2 v-else class="size-3.5 mr-1" />
          Delete
        </Button>
      </div>
    </CardFooter>
  </Card>
</template>
