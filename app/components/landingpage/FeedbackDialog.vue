<!-- components/FeedbackDialog.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

// const supabase = useSupabaseClient()

const open = ref(false)
const message = ref('')
const type = ref<'bug' | 'suggestion' | 'other'>('suggestion')
const loading = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

const types = [
  { value: 'bug', label: 'Bug' },
  { value: 'suggestion', label: 'Suggestion' },
  { value: 'other', label: 'Other' },
]

async function handleSubmit() {
  if (!message.value.trim()) {
    errorMsg.value = 'Please enter your feedback.'
    return
  }

  loading.value = true
  errorMsg.value = ''

//   const { error } = await supabase.from('feedback').insert({
//     type: type.value,
//     message: message.value.trim(),
//   })

  loading.value = false

//   if (error) {
//     errorMsg.value = 'Something went wrong. Please try again.'
//     return
//   }

  submitted.value = true
  message.value = ''

  setTimeout(() => {
    open.value = false
    submitted.value = false
  }, 1500)
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <div
        class="flex w-full items-center justify-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-700/60 px-4 py-3 text-xs font-bold tracking-wide text-slate-800 dark:text-white transition cursor-pointer"
      >
        FILE FEEDBACK REPORT
      </div>
    </DialogTrigger>

    <DialogContent class="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>Send Feedback</DialogTitle>
        <DialogDescription>
          Found a bug or have a suggestion? Let us know.
        </DialogDescription>
      </DialogHeader>

      <div v-if="!submitted" class="space-y-4">
        <div class="space-y-2">
          <Label>Type</Label>
          <div class="flex gap-2">
            <button
              v-for="t in types"
              :key="t.value"
              type="button"
              class="flex-1 rounded-md border px-3 py-1.5 text-xs font-medium transition"
              :class="type === t.value
                ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'"
              @click="type = t.value as typeof type"
            >
              {{ t.label }}
            </button>
          </div>
        </div>

        <div class="space-y-2">
          <Label>Message</Label>
          <Textarea
            v-model="message"
            placeholder="Tell us what's on your mind..."
            rows="4"
          />
        </div>

        <p v-if="errorMsg" class="text-sm text-red-500">{{ errorMsg }}</p>
      </div>

      <div v-else class="py-6 text-center text-sm text-slate-600 dark:text-slate-300">
        Thanks for your feedback! 🙏
      </div>

      <DialogFooter v-if="!submitted">
        <Button variant="outline" @click="open = false">Cancel</Button>
        <Button :disabled="loading" @click="handleSubmit">
          {{ loading ? 'Sending...' : 'Send Feedback' }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>