<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { ImageIcon, Maximize, Minimize } from 'lucide-vue-next'
import type { NewsUpdate } from '~~/layers/news-update/app/types/news'
import { Button } from '~~/shared/components/ui/button'
import { Card, CardContent } from '~~/shared/components/ui/card'

const { newsList, loading, fetchNews } = useNewsUpdate()

onMounted(async () => {
  if (!newsList.value.length) {
    await fetchNews()
  }
})

const formatDate = (date?: string | null) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const featuredItem = computed(() => newsList.value?.[0])
const regularItems = computed(() => newsList.value?.slice(1, 5) ?? [])

// Lightbox state
const lightboxItem = ref<NewsUpdate | null>(null)

const openLightbox = (item: NewsUpdate) => {
  if (!item.image_url) return
  lightboxItem.value = item
}

const closeLightbox = () => {
  lightboxItem.value = null
}
</script>

<template>
  <div class="min-h-screen p-4 sm:p-8 flex items-center justify-center font-sans">
    <div class="w-full max-w-7xl p-4 sm:p-4 relative">

      <!-- Loading State -->
      <div v-if="loading && !newsList.length" class="text-center py-24 text-muted-foreground font-medium">
        Loading latest news updates...
      </div>

      <!-- Empty State -->
      <div v-else-if="!newsList?.length" class="text-center py-24 text-muted-foreground font-medium">
        No news updates found yet.
      </div>

      <template v-else>
        <!-- Top Spotlight Grid (2 Columns) -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-16">

          <!-- Left Column -->
          <div class="space-y-6 border-r border-b-[8px] pr-4 pb-4 border-slate-200 dark:border-slate-800">
            <div class="space-y-6">
              <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
                LGU News Update
              </h1>
              
              <!-- Cleaned up item list for high readability -->
              <ul class="space-y-5">
                <li v-for="item in regularItems" :key="item.id" class="flex items-start gap-3">
                  <Icon name="lucide:check" class="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400 mt-1" stroke-width="2.5" />
                  <div>
                    <strong class="font-bold text-base text-foreground block leading-snug">{{ item.title }}</strong>
                    <span class="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed block mt-0.5">{{ item.content }}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div class="pt-4">
              <NuxtLink to="/news-update">
                <Button class="bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 rounded-full px-8 py-2.5 font-semibold text-sm shadow transition-colors">
                  All Updates
                </Button>
              </NuxtLink>
            </div>
          </div>

          <!-- Right Column: Featured (High Contrast Dark Gradient Overlay for Maximum Readability) -->
          <div v-if="featuredItem" class="relative cursor-pointer h-full">
            <Card class="relative bg-card border-border overflow-hidden h-full flex flex-col transition-all duration-300 shadow-md hover:shadow-lg">
              <div class="h-72 sm:h-96 bg-muted flex items-center justify-center relative overflow-hidden group">
                <NuxtImg
                  v-if="featuredItem.image_url"
                  :src="featuredItem.image_url"
                  :alt="featuredItem.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <ImageIcon v-else class="w-16 h-16 text-muted-foreground opacity-50" />

                <!-- Enlarge Zoom Button -->
                <button
                  v-if="featuredItem.image_url"
                  type="button"
                  class="absolute top-4 left-4 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors z-10"
                  aria-label="Enlarge Image"
                  @click.stop.prevent="openLightbox(featuredItem)"
                >
                  <Maximize class="w-4 h-4" />
                </button>

                <!-- High-contrast Gradient overlay on image bottom -->
                <div class="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col justify-end text-white z-10">
                  <h2 class="text-xl sm:text-2xl font-bold leading-snug text-white drop-shadow-sm">
                    {{ featuredItem.title }}
                  </h2>
                  <p class="text-sm mt-1.5 line-clamp-2 text-slate-200 leading-relaxed font-normal">{{ featuredItem.content }}</p>
                  <p class="text-xs mt-2 text-slate-300 font-medium flex items-center gap-1">
                    Added: {{ formatDate(featuredItem.created_at) }}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <!-- Bottom Grid (4 Columns) -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card
            v-for="item in regularItems"
            :key="item.id"
            class="bg-card border-border hover:bg-accent/40 shadow-sm hover:shadow-md transition-all group cursor-pointer overflow-hidden flex flex-col"
          >
            <div class="bg-muted flex items-center justify-center relative overflow-hidden h-48">
              <NuxtImg
                v-if="item.image_url"
                :src="item.image_url"
                :alt="item.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <Icon v-else name="lucide:image" class="w-10 h-10 text-muted-foreground opacity-50" />

              <!-- Enlarge button -->
              <button
                v-if="item.image_url"
                type="button"
                class="absolute top-3 left-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors z-10"
                aria-label="Enlarge Image"
                @click.stop.prevent="openLightbox(item)"
              >
                <Maximize class="w-4 h-4" />
              </button>
            </div>

            <CardContent class="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 class="font-bold text-base text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed font-normal">{{ item.content }}</p>
              </div>
              <div class="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span class="text-xs text-slate-500 dark:text-slate-400 font-medium">{{ formatDate(item.created_at) }}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </template>

      <!-- Lightbox Modal -->
      <Teleport to="body">
        <div
          v-if="lightboxItem"
          class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          @click="closeLightbox"
        >
          <div class="w-full max-w-2xl bg-card rounded-xl overflow-hidden shadow-2xl" @click.stop>
            <div class="relative bg-black">
              <img
                :src="lightboxItem.image_url!"
                :alt="lightboxItem.title"
                class="w-full max-h-[75vh] object-contain mx-auto"
              />
              <button
                type="button"
                class="absolute top-4 right-4 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full backdrop-blur-md transition-colors z-10"
                aria-label="Close"
                @click.stop="closeLightbox"
              >
                <Minimize class="w-4 h-4" />
              </button>

              <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent text-white">
                <h2 class="text-xl sm:text-2xl font-bold text-white">
                  {{ lightboxItem.title }}
                </h2>
                <p v-if="lightboxItem.content" class="text-sm mt-1.5 text-slate-200 leading-relaxed">
                  {{ lightboxItem.content }}
                </p>
                <p class="text-xs mt-2 text-slate-300 font-medium">
                  Added: {{ formatDate(lightboxItem.created_at) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>
