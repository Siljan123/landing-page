<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'

const newsTarget = ref(null)
const newsVisible = ref(false)

const { stop } = useIntersectionObserver(
  newsTarget,
  ([entry]) => {
    if (entry?.isIntersecting) {
      newsVisible.value = true
      stop()
    }
  },
  { threshold: 0.2 }
)

definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div>
    <LandingpageBodyContent />
   
    <LandingpageDirectionalContent />
       <div class="bg-slate-100 dark:bg-gray-800">
      <LandingpageHumanResourcesBulletin />
    </div>
    <div class="bg-slate-100 dark:bg-gray-800">
      <LandingpageIntegratedEnterpriseSuite />
    </div>
    
    <div
      ref="newsTarget"
      class="bg-gray-100 dark:bg-gray-900 transition-all duration-700 ease-out"
      :class="newsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    >
      <LandingpageNewsUpdate />
    </div>
  </div>
</template>