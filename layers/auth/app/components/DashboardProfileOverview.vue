<script setup lang="ts">
import { ref } from 'vue'
import { ShieldCheck, Building, UserCheck, Sparkles, CheckCircle2 } from 'lucide-vue-next'

defineProps<{
  userEmail?: string
  userId?: string
}>()

const { isAuthor, userRole, updateUserRole, loading } = useAuth()
const roleSuccess = ref(false)

const makeAuthor = async () => {
  await updateUserRole('author')
  roleSuccess.value = true
  setTimeout(() => {
    roleSuccess.value = false
  }, 4000)
}
</script>

<template>
  <Card class="border-border bg-card">
    <CardHeader>
      <CardTitle class="text-base font-bold text-foreground">Citizen Profile Overview</CardTitle>
      <CardDescription class="text-xs text-muted-foreground">
        Your registered details with LGU Siljan Portal.
      </CardDescription>
    </CardHeader>

    <CardContent class="flex flex-col gap-4">
      <div class="flex items-center justify-between gap-4 p-4 rounded-lg bg-muted/40 border border-border">
        <div class="flex items-center gap-4">
          <div class="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
            {{ userEmail ? userEmail.charAt(0).toUpperCase() : 'C' }}
          </div>
          <div class="flex flex-col gap-0.5">
            <span class="text-sm font-semibold text-foreground">
              {{ userEmail || 'citizen@siljan.gov.ph' }}
            </span>
            <div class="flex items-center gap-2">
              <Badge variant="secondary" class="text-[10px]">
                Role: {{ (userRole || 'author').toUpperCase() }}
              </Badge>
              <span class="text-xs text-muted-foreground">UID: {{ userId?.substring(0, 8) || 'USR-2026' }}</span>
            </div>
          </div>
        </div>

        <Button
          v-if="!isAuthor"
          size="sm"
          variant="outline"
          class="text-xs gap-1 border-primary/40 text-primary"
          :disabled="loading"
          @click="makeAuthor"
        >
          <Sparkles class="size-3.5" />
          Set Role to Author
        </Button>
      </div>

      <Alert v-if="roleSuccess" variant="success" class="py-2">
        <CheckCircle2 class="size-4" />
        <AlertDescription class="text-xs font-semibold">
          Role updated to Author! You can now access News Updates.
        </AlertDescription>
      </Alert>

      <Separator />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div class="flex flex-col gap-1 p-3 rounded-md bg-muted/20 border border-border">
          <span class="text-muted-foreground font-medium">Security Status</span>
          <span class="text-foreground font-semibold flex items-center gap-1 text-emerald-600">
            <ShieldCheck class="size-3.5" />
            2-Factor Authentication Enabled
          </span>
        </div>
        <div class="flex flex-col gap-1 p-3 rounded-md bg-muted/20 border border-border">
          <span class="text-muted-foreground font-medium">LGU Resident Status</span>
          <span class="text-foreground font-semibold flex items-center gap-1">
            <Building class="size-3.5 text-primary" />
            Barangay Siljan Central
          </span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
