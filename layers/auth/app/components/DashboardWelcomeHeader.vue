<script setup lang="ts">
import { Sparkles, ShieldCheck, Plus } from 'lucide-vue-next'

defineProps<{
  userEmail?: string
}>()
</script>

<template>
  <Card class="border-border bg-gradient-to-r from-primary/10 via-background to-card shadow-sm">
    <CardHeader class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2">
          <Badge variant="outline" class="gap-1 py-0.5">
            <Sparkles class="size-3 text-primary" />
            <span>Verified Account</span>
          </Badge>
          <Badge variant="secondary" class="gap-1">
            <ShieldCheck class="size-3 text-emerald-500" />
            <span>Identity Authenticated</span>
          </Badge>
        </div>
        <CardTitle class="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, {{ userEmail ? userEmail.split('@')[0] : 'Citizen' }}!
        </CardTitle>
        <CardDescription class="text-xs text-muted-foreground">
          Manage your official applications, civic requests, and municipal transactions securely online.
        </CardDescription>
      </div>

      <div class="flex items-center gap-2">
        <Button size="sm">
          <Plus data-icon="inline-start" />
          New Application
        </Button>
      </div>
    </CardHeader>
  </Card>
</template>
