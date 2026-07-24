<script setup lang="ts">

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { ImageIcon } from 'lucide-vue-next'

interface NewsItem {
  id: string
  date: string
  title: string
  department: string
  imageUrl?: string
  href?: string
}

const newsItems: NewsItem[] = [
  {
    id: '1',
    date: 'July 10, 2026',
    title: 'LGU Receives Regional Technological Digital Transformation Milestone Award',
    department: 'Public Information Office',
  },
  {
    id: '2',
    date: 'July 08, 2026',
    title: 'New Inclusive Grassroots Livelihood Funding Distributed to Rural Cooperatives',
    department: 'Social Welfare Department',
  },
  {
    id: '3',
    date: 'July 05, 2026',
    title: 'City Health Office Launches Free Vaccination Drive for Barangay Residents',
    department: 'City Health Office',
  },
  {
    id: '4',
    date: 'July 03, 2026',
    title: 'Business Permits Desk Rolls Out Online Renewal System',
    department: 'Business Permits Desk',
  },
]

// --- carousel index tracking ---
const api = ref<CarouselApi>()
const currentSlide = ref(0)
const slideCount = ref(0)

function setApi(val: CarouselApi) {
  api.value = val
  if (!val) return

  slideCount.value = val.scrollSnapList().length
  currentSlide.value = val.selectedScrollSnap()

  val.on('select', () => {
    currentSlide.value = val.selectedScrollSnap()
  })
}

function scrollTo(index: number) {
  api.value?.scrollTo(index)
}
</script>

<template>
  <section class="max-w-7xl mx-auto px-4 py-8">
    <div class="flex items-baseline justify-between mb-4">
      <h2 class="text-2xl font-bold">LGU News & Updates</h2>
      <a href="#" class="text-sm font-semibold text-blue-700 hover:underline tracking-wide">
        ALL UPDATES
      </a>
    </div>

    <Carousel class="w-full" :opts="{ align: 'start' }" @init-api="setApi">
      <CarouselContent>
        <CarouselItem v-for="item in newsItems" :key="item.id" class="basis-full sm:basis-1/2">
          <div class="p-1">
            <a :href="item.href ?? '#'" class="block group">
              <Card class="overflow-hidden py-0 gap-0">
                <div class="aspect-video bg-gray-100 flex items-center justify-center border-b">
                  <img
                    v-if="item.imageUrl"
                    :src="item.imageUrl"
                    :alt="item.title"
                    class="w-full h-full object-cover"
                  />
                  <ImageIcon v-else class="w-10 h-10 text-gray-300" />
                </div>
                <CardContent class="p-4">
                  <p class="text-sm text-muted-foreground mb-1">{{ item.date }}</p>
                  <h3
                    class="font-bold leading-snug mb-2 group-hover:text-blue-700 transition-colors"
                  >
                    {{ item.title }}
                  </h3>
                  <p class="text-sm text-muted-foreground">{{ item.department }}</p>
                </CardContent>
              </Card>
            </a>
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>

    <!-- number / dot indicators -->
    <div class="flex items-center justify-center gap-2 mt-4">
      <button
        v-for="index in slideCount"
        :key="index"
        class="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold transition"
        :class="
          currentSlide === index - 1
            ? 'bg-blue-700 text-white'
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        "
        @click="scrollTo(index - 1)"
      >
        {{ index }}
      </button>
    </div>
  </section>
</template>