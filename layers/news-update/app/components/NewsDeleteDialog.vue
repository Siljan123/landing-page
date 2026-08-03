<script setup lang="ts">
import { Trash2, Loader2 } from 'lucide-vue-next'

const props = defineProps<{
  open: boolean
  deletingId?: number | null
  itemId: number | null
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'confirm', id: number): void
}>()

const handleConfirm = () => {
  if (props.itemId !== null) {
    emit('confirm', props.itemId)
  }
}
</script>

<template>
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent class="max-w-sm text-center">
      <div class="size-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto mb-2">
        <Trash2 class="size-6" />
      </div>

      <DialogHeader class="text-center">
        <DialogTitle class="text-center">Delete News Update?</DialogTitle>
        <DialogDescription class="text-center">
          Are you sure you want to delete news item #{{ itemId }}? This action cannot be undone.
        </DialogDescription>
      </DialogHeader>

      <DialogFooter class="sm:justify-center gap-2 pt-2">
        <Button variant="outline" @click="emit('update:open', false)" :disabled="deletingId === itemId">
          Cancel
        </Button>
        <Button variant="destructive" @click="handleConfirm" :disabled="deletingId === itemId">
          <Loader2 v-if="deletingId === itemId" class="size-4 mr-2 animate-spin" />
          Delete
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
