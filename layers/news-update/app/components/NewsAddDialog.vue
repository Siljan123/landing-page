<script setup lang="ts">
import { ref, watch } from 'vue'
import { Newspaper, Upload, Sparkles, Link as LinkIcon, X, Loader2 } from 'lucide-vue-next'
import type { CreateNewsPayload } from '../types/news'

const props = defineProps<{
  open: boolean
  submitting?: boolean
  presetImages: Array<{ label: string; url: string }>
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'submit', payload: CreateNewsPayload): void
}>()

const title = ref('')
const content = ref('')
const imageUrl = ref('')
const imageTab = ref<'upload' | 'presets' | 'url'>('upload')
const formError = ref<string | null>(null)
const fileInputRef = ref<HTMLInputElement | null>(null)

watch(() => props.open, (isOpen) => {
  if (isOpen) {
    title.value = ''
    content.value = ''
    imageUrl.value = ''
    imageTab.value = 'upload'
    formError.value = null
  }
})

const handleFileUpload = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  if (file.size > 10 * 1024 * 1024) {
    formError.value = 'File size must be less than 10MB.'
    return
  }

  if (!file.type.startsWith('image/')) {
    formError.value = 'Please select a valid image file.'
    return
  }

  formError.value = null
  const reader = new FileReader()
  reader.onload = (e) => {
    imageUrl.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

const handleSubmit = () => {
  if (!title.value.trim() || !content.value.trim()) {
    formError.value = 'Title and Content are required.'
    return
  }

  emit('submit', {
    title: title.value,
    content: content.value,
    image_url: imageUrl.value || null
  })
}

const handleClose = () => {
  emit('update:open', false)
  formError.value = null
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-lg">
      <DialogHeader>
        <DialogTitle class="flex items-center gap-2">
          <Newspaper class="size-5 text-primary" />
          Publish News Update
        </DialogTitle>
        <DialogDescription>
          Post a new announcement or press update to the municipality bulletin.
        </DialogDescription>
      </DialogHeader>

      <Alert v-if="formError" variant="destructive" class="my-2">
        <AlertDescription class="text-xs">{{ formError }}</AlertDescription>
      </Alert>

      <div class="flex flex-col gap-4 py-2">
        <div class="flex flex-col gap-1.5">
          <Label for="new-title" class="font-semibold text-xs uppercase tracking-wider">
            Title <span class="text-destructive">*</span>
          </Label>
          <Input
            id="new-title"
            v-model="title"
            type="text"
            placeholder="e.g. Annual LGU Health & Wellness Summit 2026"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <Label for="new-content" class="font-semibold text-xs uppercase tracking-wider">
            Content Details <span class="text-destructive">*</span>
          </Label>
          <Textarea
            id="new-content"
            v-model="content"
            rows="4"
            placeholder="Write full announcement details..."
          />
        </div>

        <div class="flex flex-col gap-2">
          <Label class="font-semibold text-xs uppercase tracking-wider">
            Image Attachment
          </Label>

          <!-- Tabs: Upload | Presets | URL -->
          <Tabs v-model="imageTab" class="w-full">
            <TabsList class="grid grid-cols-3 w-full">
              <TabsTrigger value="upload" class="gap-1 text-xs">
                <Upload class="size-3.5" /> File
              </TabsTrigger>
              <TabsTrigger value="presets" class="gap-1 text-xs">
                <Sparkles class="size-3.5" /> Sample
              </TabsTrigger>
              <TabsTrigger value="url" class="gap-1 text-xs">
                <LinkIcon class="size-3.5" /> URL
              </TabsTrigger>
            </TabsList>

            <!-- Tab: File Upload -->
            <TabsContent value="upload" class="pt-2">
              <input
                ref="fileInputRef"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleFileUpload"
              />
              <div
                @click="fileInputRef?.click()"
                class="border-2 border-dashed border-border hover:border-primary rounded-xl p-6 text-center cursor-pointer bg-muted/40 hover:bg-muted transition-all flex flex-col items-center justify-center gap-2"
              >
                <div class="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Upload class="size-5" />
                </div>
                <div class="flex flex-col gap-0.5">
                  <p class="text-xs font-semibold text-foreground">Click to upload an image from your device</p>
                  <p class="text-[11px] text-muted-foreground">PNG, JPG, WebP up to 10MB</p>
                </div>
              </div>
            </TabsContent>

            <!-- Tab: Presets -->
            <TabsContent value="presets" class="pt-2">
              <div class="grid grid-cols-3 gap-2 max-h-44 overflow-y-auto p-1 bg-muted rounded-lg">
                <div
                  v-for="(p, idx) in presetImages"
                  :key="idx"
                  @click="imageUrl = p.url"
                  class="relative aspect-video rounded-md overflow-hidden cursor-pointer border-2 transition-all group"
                  :class="imageUrl === p.url ? 'border-primary scale-95 shadow' : 'border-transparent hover:opacity-80'"
                >
                  <img :src="p.url" :alt="p.label" class="size-full object-cover" />
                  <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-1">
                    <span class="text-[9px] text-white font-medium line-clamp-1">{{ p.label }}</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <!-- Tab: URL -->
            <TabsContent value="url" class="pt-2">
              <Input
                v-model="imageUrl"
                type="url"
                placeholder="https://images.unsplash.com/photo-..."
              />
            </TabsContent>
          </Tabs>

          <!-- Image Preview Box -->
          <div v-if="imageUrl" class="relative rounded-lg overflow-hidden h-36 bg-muted flex items-center justify-center border border-border">
            <img :src="imageUrl" alt="Preview" class="size-full object-cover" />
            <Button
              variant="destructive"
              size="icon"
              class="absolute top-2 right-2 size-6 rounded-full"
              @click="imageUrl = ''"
            >
              <X class="size-3" />
            </Button>
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" @click="handleClose" :disabled="submitting">
          Cancel
        </Button>
        <Button @click="handleSubmit" :disabled="submitting">
          <Loader2 v-if="submitting" class="size-4 mr-2 animate-spin" />
          Publish
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
