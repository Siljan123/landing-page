<script setup lang="ts">
import { CreditCard, Download } from 'lucide-vue-next'

export interface BillingRecord {
  invoice: string
  description: string
  amount: string
  date: string
  status: string
}

defineProps<{
  billingRecords: BillingRecord[]
}>()
</script>

<template>
  <Card class="border-border bg-card">
    <CardHeader>
      <CardTitle class="text-base font-bold text-foreground">Payment History & Assessment</CardTitle>
      <CardDescription class="text-xs text-muted-foreground">
        Official receipts and online transaction logs.
      </CardDescription>
    </CardHeader>

    <CardContent class="flex flex-col gap-3">
      <div
        v-for="item in billingRecords"
        :key="item.invoice"
        class="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-lg border border-border bg-muted/30 gap-3"
      >
        <div class="flex items-start gap-3">
          <div class="flex size-9 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mt-0.5">
            <CreditCard class="size-4" />
          </div>
          <div class="flex flex-col gap-0.5">
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono text-muted-foreground">{{ item.invoice }}</span>
              <Badge variant="outline" class="text-[10px] text-emerald-600 border-emerald-500/30">
                {{ item.status }}
              </Badge>
            </div>
            <h4 class="text-sm font-semibold text-foreground">
              {{ item.description }}
            </h4>
            <p class="text-xs text-muted-foreground">
              Paid on {{ item.date }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-sm font-bold text-foreground">{{ item.amount }}</span>
          <Button variant="outline" size="sm" class="text-xs gap-1">
            <Download class="size-3.5" />
            Receipt
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
