<script setup lang="ts">
import {
  FileText,
  Clock,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  CalendarCheck
} from 'lucide-vue-next'
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <Card class="border-border bg-card">
      <CardHeader class="flex flex-row items-center justify-between py-3">
        <CardTitle class="text-xs font-medium text-muted-foreground">Active Applications</CardTitle>
        <div class="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
          <FileText class="size-4" />
        </div>
      </CardHeader>
      <CardContent class="py-2">
        <div class="text-2xl font-bold text-foreground">3</div>
        <p class="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <Clock class="size-3 text-amber-500" />
          1 pending review
        </p>
      </CardContent>
    </Card>

    <Card class="border-border bg-card">
      <CardHeader class="flex flex-row items-center justify-between py-3">
        <CardTitle class="text-xs font-medium text-muted-foreground">Issued Clearance</CardTitle>
        <div class="flex size-8 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 class="size-4" />
        </div>
      </CardHeader>
      <CardContent class="py-2">
        <div class="text-2xl font-bold text-foreground">12</div>
        <p class="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <ShieldCheck class="size-3 text-emerald-500" />
          100% Valid & Verified
        </p>
      </CardContent>
    </Card>

    <Card class="border-border bg-card">
      <CardHeader class="flex flex-row items-center justify-between py-3">
        <CardTitle class="text-xs font-medium text-muted-foreground">Recent Payments</CardTitle>
        <div class="flex size-8 items-center justify-center rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400">
          <CreditCard class="size-4" />
        </div>
      </CardHeader>
      <CardContent class="py-2">
        <div class="text-2xl font-bold text-foreground">₱ 3,650.00</div>
        <p class="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <CheckCircle2 class="size-3 text-blue-500" />
          All dues settled
        </p>
      </CardContent>
    </Card>

    <Card class="border-border bg-card">
      <CardHeader class="flex flex-row items-center justify-between py-3">
        <CardTitle class="text-xs font-medium text-muted-foreground">Appointments</CardTitle>
        <div class="flex size-8 items-center justify-center rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400">
          <CalendarCheck class="size-4" />
        </div>
      </CardHeader>
      <CardContent class="py-2">
        <div class="text-2xl font-bold text-foreground">1 Scheduled</div>
        <p class="text-xs text-muted-foreground flex items-center gap-1 mt-1">
          <Clock class="size-3 text-purple-500" />
          Aug 05, 2026 at 10:00 AM
        </p>
      </CardContent>
    </Card>
  </div>
</template>
