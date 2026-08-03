<script setup lang="ts">
import { ref } from 'vue'
import {
  Image as ImageIcon, Maximize2, Minimize2, Calendar, Edit3, Trash2,
  Loader2, Eye, ChevronDown, ChevronUp
} from 'lucide-vue-next'
import type { NewsUpdate } from '../types/news'
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell
} from '~~/shared/components/ui/table'

const props = defineProps<{
  items: NewsUpdate[]
  deletingId?: number | null
  formatDate: (dateStr?: string) => string
}>()

const emit = defineEmits<{
  (e: 'openLightbox', item: NewsUpdate): void
  (e: 'openEdit', item: NewsUpdate): void
  (e: 'openDelete', id: number): void
}>()

// State for image zoom/expansion per row ID
const expandedImageIds = ref<Record<number, boolean>>({})

// Toggle individual image expand/minimize mode in table
const toggleImageExpand = (id: number) => {
  expandedImageIds.value[id] = !expandedImageIds.value[id]
}

// Global image expansion toggle for table
const isAllExpanded = ref(false)
const toggleAllImages = () => {
  isAllExpanded.value = !isAllExpanded.value
  props.items.forEach(item => {
    if (item.id) {
      expandedImageIds.value[item.id] = isAllExpanded.value
    }
  })
}

// Expanded text content per row ID
const expandedContentIds = ref<Record<number, boolean>>({})
const toggleContentExpand = (id: number) => {
  expandedContentIds.value[id] = !expandedContentIds.value[id]
}
</script>

<template>
  <Card class="border-border bg-card shadow-sm overflow-hidden">
    <Table>
      <TableHeader>
        <TableRow class="bg-muted/60 hover:bg-muted/60">
          <TableHead class="w-36 sm:w-44">
            <div class="flex items-center gap-1.5 font-semibold">
              <span>Image</span>
              <Button
                variant="ghost"
                size="icon"
                class="size-6 rounded"
                :title="isAllExpanded ? 'Minimize All Images' : 'Expand All Images'"
                @click="toggleAllImages"
              >
                <Minimize2 v-if="isAllExpanded" class="size-3 text-muted-foreground" />
                <Maximize2 v-else class="size-3 text-muted-foreground" />
              </Button>
            </div>
          </TableHead>
          <TableHead class="min-w-[180px] font-semibold">Title & ID</TableHead>
          <TableHead class="min-w-[240px] font-semibold">Content</TableHead>
          <TableHead class="w-40 font-semibold">Published Date</TableHead>
          <TableHead class="w-36 text-right font-semibold">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow
          v-for="item in items"
          :key="item.id"
          class="group transition-colors"
        >
          <!-- Image Cell (Supports Minimize & Maximize in Table) -->
          <TableCell class="align-top py-3">
            <div
              v-if="item.image_url"
              class="relative rounded-lg overflow-hidden border border-border bg-muted group/img transition-all duration-300"
              :class="expandedImageIds[item.id!] ? 'w-48 h-32' : 'w-20 h-14'"
            >
              <img
                :src="item.image_url"
                :alt="item.title"
                class="size-full object-cover"
              />
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1">
                <!-- Toggle Table Row Thumbnail / Expanded -->
                <Button
                  variant="secondary"
                  size="icon"
                  class="size-6 rounded-full bg-background/80 hover:bg-background shadow"
                  :title="expandedImageIds[item.id!] ? 'Minimize thumbnail' : 'Expand row image'"
                  @click="toggleImageExpand(item.id!)"
                >
                  <Minimize2 v-if="expandedImageIds[item.id!]" class="size-3 text-foreground" />
                  <Maximize2 v-else class="size-3 text-foreground" />
                </Button>

                <!-- Open Lightbox Modal -->
                <Button
                  variant="secondary"
                  size="icon"
                  class="size-6 rounded-full bg-background/80 hover:bg-background shadow"
                  title="Enlarge in Lightbox"
                  @click="emit('openLightbox', item)"
                >
                  <Eye class="size-3 text-foreground" />
                </Button>
              </div>
            </div>

            <div v-else class="w-20 h-14 rounded-lg bg-muted border border-border flex flex-col items-center justify-center text-muted-foreground">
              <ImageIcon class="size-5 stroke-1 opacity-50" />
              <span class="text-[10px]">No image</span>
            </div>
          </TableCell>

          <!-- Title & ID Cell -->
          <TableCell class="align-top py-3">
            <div class="flex flex-col gap-1">
              <span class="font-bold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                {{ item.title }}
              </span>
              <span class="text-xs text-muted-foreground font-mono">
                ID: #{{ item.id }}
              </span>
            </div>
          </TableCell>

          <!-- Content Cell with Expandable text -->
          <TableCell class="align-top py-3">
            <div class="flex flex-col gap-1 max-w-md">
              <p
                class="text-xs text-muted-foreground whitespace-pre-line leading-relaxed"
                :class="{ 'line-clamp-2': !expandedContentIds[item.id!] }"
              >
                {{ item.content }}
              </p>
              <button
                v-if="item.content.length > 100"
                class="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline self-start"
                @click="toggleContentExpand(item.id!)"
              >
                <span>{{ expandedContentIds[item.id!] ? 'Show less' : 'Read more' }}</span>
                <ChevronUp v-if="expandedContentIds[item.id!]" class="size-3" />
                <ChevronDown v-else class="size-3" />
              </button>
            </div>
          </TableCell>

          <!-- Date Cell -->
          <TableCell class="align-top py-3 text-xs text-muted-foreground">
            <div class="inline-flex items-center gap-1 bg-muted/60 px-2 py-1 rounded font-medium text-[11px]">
              <Calendar class="size-3" />
              {{ formatDate(item.created_at) }}
            </div>
          </TableCell>

          <!-- Actions Cell -->
          <TableCell class="align-top py-3 text-right">
            <div class="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon"
                class="size-8 text-muted-foreground hover:text-primary"
                title="Edit item"
                @click="emit('openEdit', item)"
              >
                <Edit3 class="size-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                class="size-8 text-muted-foreground hover:text-destructive"
                title="Delete item"
                @click="item.id && emit('openDelete', item.id)"
                :disabled="deletingId === item.id"
              >
                <Loader2 v-if="deletingId === item.id" class="size-4 animate-spin text-destructive" />
                <Trash2 v-else class="size-4" />
              </Button>

              <Button
                v-if="item.image_url"
                variant="ghost"
                size="icon"
                class="size-8 text-muted-foreground hover:text-foreground"
                title="Maximize Lightbox"
                @click="emit('openLightbox', item)"
              >
                <Eye class="size-4" />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </Card>
</template>
