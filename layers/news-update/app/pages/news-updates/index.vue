<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import {
  Plus, Newspaper, RefreshCw, AlertCircle, CheckCircle2,
  Search, ExternalLink, X, Sparkles, LayoutGrid, Table as TableIcon
} from 'lucide-vue-next'

import type { NewsUpdate, CreateNewsPayload, UpdateNewsPayload } from '../../types/news'

definePageMeta({
  title: 'News Updates',
  layout: 'auth',
  middleware: 'author-only',
})

const {
  newsList,
  loading,
  submitting,
  deletingId,
  error,
  fetchNews,
  addNews,
  deleteNews,
  updateNews
} = useNewsUpdate()

// View mode: 'grid' | 'table'
const viewMode = ref<'grid' | 'table'>('grid')

// Pagination state
const currentPage = ref(1)
const itemsPerPage = ref(6)

// Local state for dialogs & selected items
const isAddDialogOpen = ref(false)
const isEditDialogOpen = ref(false)
const selectedEditItem = ref<NewsUpdate | null>(null)
const deleteConfirmId = ref<number | null>(null)
const lightboxItem = ref<NewsUpdate | null>(null)
const isLightboxOpen = ref(false)

const presetImages = [
  { label: 'Community Event', url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80' },
  { label: 'Infrastructure', url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80' },
  { label: 'Healthcare & Medical', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80' },
  { label: 'Education & Schools', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80' },
  { label: 'Public Services', url: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80' },
  { label: 'Environment & Parks', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80' }
]

const isDeleteConfirmOpen = computed({
  get: () => deleteConfirmId.value !== null,
  set: (val: boolean) => {
    if (!val) deleteConfirmId.value = null
  }
})

const successMessage = ref<string | null>(null)
const searchQuery = ref('')

const filteredNews = computed(() => {
  if (!searchQuery.value.trim()) return newsList.value
  const query = searchQuery.value.toLowerCase()
  return newsList.value.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.content.toLowerCase().includes(query)
  )
})

// Reset page on search change
watch(searchQuery, () => {
  currentPage.value = 1
})

const paginatedNews = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  return filteredNews.value.slice(start, start + itemsPerPage.value)
})

const startItemIndex = computed(() => {
  if (filteredNews.value.length === 0) return 0
  return (currentPage.value - 1) * itemsPerPage.value + 1
})

const endItemIndex = computed(() => {
  return Math.min(currentPage.value * itemsPerPage.value, filteredNews.value.length)
})

onMounted(async () => {
  await fetchNews()
})

const formatDate = (dateStr?: string) => {
  if (!dateStr) return 'Just now'
  return new Date(dateStr).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const showSuccess = (msg: string) => {
  successMessage.value = msg
  setTimeout(() => {
    successMessage.value = null
  }, 4000)
}

// Dialog openers
const openAddDialog = () => {
  isAddDialogOpen.value = true
}

const openEditDialog = (item: NewsUpdate) => {
  selectedEditItem.value = item
  isEditDialogOpen.value = true
}

const openLightbox = (item: NewsUpdate) => {
  lightboxItem.value = item
  isLightboxOpen.value = true
}

// Handlers
const handleAddNews = async (payload: CreateNewsPayload) => {
  try {
    await addNews(payload)
    isAddDialogOpen.value = false
    showSuccess('News update published successfully!')
  } catch (err: any) {
    console.error('Publish failed:', err)
  }
}

const handleUpdateNews = async ({ id, data }: { id: number; data: UpdateNewsPayload }) => {
  try {
    await updateNews(id, data)
    isEditDialogOpen.value = false
    selectedEditItem.value = null
    showSuccess('News update saved successfully!')
  } catch (err: any) {
    console.error('Update failed:', err)
  }
}

const handleDeleteNews = async (id: number) => {
  try {
    await deleteNews(id)
    deleteConfirmId.value = null
    showSuccess('News update deleted successfully.')
  } catch (err: any) {
    console.error('Delete failed:', err)
  }
}
</script>

<template>
  <div class="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="max-w-7xl mx-auto flex flex-col gap-8">

      <!-- Header Banner Showcase Component -->
      <NewsHeader
        :loading="loading"
        @refresh="fetchNews"
        @open-add="openAddDialog"
      />

      <!-- Success Notification Alert -->
      <Alert v-if="successMessage" variant="success" class="flex items-center justify-between shadow-sm">
        <div class="flex items-center gap-3">
          <CheckCircle2 class="size-5 shrink-0" />
          <AlertDescription class="font-medium text-sm">
            {{ successMessage }}
          </AlertDescription>
        </div>
        <Button variant="ghost" size="icon" class="size-8" @click="successMessage = null">
          <X class="size-4" />
        </Button>
      </Alert>

      <!-- Controls, Search Bar, Layout Toggle, and Page Size -->
      <Card class="p-4 bg-card border-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <!-- Search Input -->
        <div class="relative w-full md:max-w-md">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            v-model="searchQuery"
            type="text"
            placeholder="Search news by title or content..."
            class="pl-9 pr-8"
          />
          <Button
            v-if="searchQuery"
            variant="ghost"
            size="icon"
            class="absolute right-1 top-1/2 -translate-y-1/2 size-6 rounded-full"
            @click="searchQuery = ''"
          >
            <X class="size-3" />
          </Button>
        </div>

        <!-- Controls: View Mode & Page Items Selector & Items Summary -->
        <div class="flex flex-wrap items-center justify-between md:justify-end gap-3 w-full md:w-auto text-xs">
          <!-- View Mode Toggle (Grid vs Table) -->
          <div class="flex items-center border border-border rounded-lg p-0.5 bg-muted/40">
            <Button
              variant="ghost"
              size="sm"
              class="h-7 px-2.5 rounded-md gap-1.5 text-xs font-medium"
              :class="viewMode === 'grid' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'"
              @click="viewMode = 'grid'"
            >
              <LayoutGrid class="size-3.5" />
              Grid
            </Button>

            <Button
              variant="ghost"
              size="sm"
              class="h-7 px-2.5 rounded-md gap-1.5 text-xs font-medium"
              :class="viewMode === 'table' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'"
              @click="viewMode = 'table'"
            >
              <TableIcon class="size-3.5" />
              Table
            </Button>
          </div>

          <!-- Page Size Selector -->
          <div class="flex items-center gap-1.5">
            <span class="text-muted-foreground hidden sm:inline">Per page:</span>
            <div class="flex items-center border border-border rounded-lg p-0.5 bg-muted/40">
              <button
                v-for="size in [6, 12, 24]"
                :key="size"
                class="px-2 py-0.5 rounded text-[11px] font-semibold transition-colors"
                :class="itemsPerPage === size ? 'bg-background text-primary shadow-xs' : 'text-muted-foreground hover:text-foreground'"
                @click="itemsPerPage = size; currentPage = 1"
              >
                {{ size }}
              </button>
            </div>
          </div>

          <!-- Counter Badge -->
          <div class="flex items-center gap-1 text-muted-foreground shrink-0">
            <span>Showing</span>
            <Badge variant="outline" class="font-bold">
              {{ startItemIndex }}-{{ endItemIndex }} of {{ filteredNews.length }}
            </Badge>
          </div>
        </div>
      </Card>

      <!-- Loading Skeleton State -->
      <div v-if="loading && !newsList.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card v-for="n in 6" :key="n" class="overflow-hidden">
          <Skeleton class="h-48 w-full rounded-none" />
          <CardContent class="p-6 flex flex-col gap-3">
            <Skeleton class="h-5 w-3/4" />
            <Skeleton class="h-4 w-full" />
            <Skeleton class="h-4 w-2/3" />
          </CardContent>
        </Card>
      </div>

      <!-- Empty State -->
      <Card v-else-if="!filteredNews.length" class="p-12 text-center border-dashed flex flex-col items-center gap-4">
        <div class="p-4 rounded-full bg-muted">
          <Newspaper class="size-12 text-muted-foreground stroke-1" />
        </div>
        <h3 class="text-lg font-bold text-foreground">No news updates found</h3>
        <p class="text-xs text-muted-foreground max-w-md">
          {{ searchQuery ? 'No posts match your search keywords. Try adjusting your query.' : 'There are currently no published news updates in your database.' }}
        </p>
        <Button class="mt-2 gap-2" @click="openAddDialog">
          <Plus data-icon="inline-start" class="size-4" />
          Create First Post
        </Button>
      </Card>

      <!-- Content Views: Grid View vs Table View -->
      <template v-else>
        <!-- Grid View -->
        <div v-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NewsCard
            v-for="item in paginatedNews"
            :key="item.id"
            :item="item"
            :deleting-id="deletingId"
            :format-date="formatDate"
            @open-lightbox="openLightbox"
            @open-edit="openEditDialog"
            @open-delete="deleteConfirmId = $event"
          />
        </div>

        <!-- Table View with Image Maximize / Minimize -->
        <NewsTable
          v-else-if="viewMode === 'table'"
          :items="paginatedNews"
          :deleting-id="deletingId"
          :format-date="formatDate"
          @open-lightbox="openLightbox"
          @open-edit="openEditDialog"
          @open-delete="deleteConfirmId = $event"
        />

        <!-- Shadcn Pagination Component Footer -->
        <Card v-if="filteredNews.length > itemsPerPage" class="p-4 bg-card border-border shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="text-xs text-muted-foreground">
            Page <span class="font-semibold text-foreground">{{ currentPage }}</span> of <span class="font-semibold text-foreground">{{ Math.ceil(filteredNews.length / itemsPerPage) }}</span>
          </div>

          <Pagination
            v-model:page="currentPage"
            :total="filteredNews.length"
            :items-per-page="itemsPerPage"
            :sibling-count="1"
            show-edges
            class="mx-0 w-auto"
          >
            <PaginationContent>
              <PaginationFirst />
              <PaginationPrevious />

              <template v-for="(item, index) in Math.ceil(filteredNews.length / itemsPerPage)" :key="index">
                <PaginationItem
                  :value="item"
                  :is-active="item === currentPage"
                  @click="currentPage = item"
                >
                  {{ item }}
                </PaginationItem>
              </template>

              <PaginationNext />
              <PaginationLast />
            </PaginationContent>
          </Pagination>
        </Card>
      </template>

    </div>

    <NewsAddDialog
      v-model:open="isAddDialogOpen"
      :submitting="submitting"
      :preset-images="presetImages"
      @submit="handleAddNews"
    />

    <NewsEditDialog
      v-model:open="isEditDialogOpen"
      :submitting="submitting"
      :item="selectedEditItem"
      :preset-images="presetImages"
      @submit="handleUpdateNews"
    />

    <NewsDeleteDialog
      v-model:open="isDeleteConfirmOpen"
      :deleting-id="deletingId"
      :item-id="deleteConfirmId"
      @confirm="handleDeleteNews"
    />

    <NewsLightboxDialog
      v-model:open="isLightboxOpen"
      :item="lightboxItem"
      :format-date="formatDate"
    />

  </div>
</template>
