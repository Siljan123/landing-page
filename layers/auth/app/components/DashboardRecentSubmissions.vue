<script setup lang="ts">
import { FileText, Eye, ArrowUpRight } from 'lucide-vue-next'

export interface ApplicationItem {
  id: string
  title: string
  department: string
  date: string
  status: string
  statusVariant: 'default' | 'secondary' | 'destructive' | 'outline'
}

defineProps<{
  applications: ApplicationItem[]
}>()
</script>

<template>
  <Card class="border-border bg-card">
    <CardHeader class="flex flex-row items-center justify-between">
      <div class="flex flex-col gap-0.5">
        <CardTitle class="text-base font-bold text-foreground">Recent Submissions</CardTitle>
        <CardDescription class="text-xs text-muted-foreground">
          Track status and download updates for your filed document requests.
        </CardDescription>
      </div>
      <Button variant="outline" size="sm" class="text-xs">
        View All
      </Button>
    </CardHeader>

    <CardContent class="flex flex-col gap-3">
      <div
        v-for="app in applications"
        :key="app.id"
        class="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-lg border border-border bg-muted/30 hover:bg-muted/60 transition-colors gap-3"
      >
        <div class="flex items-start gap-3">
          <div class="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary mt-0.5">
            <FileText class="size-4" />
          </div>
          <div class="flex flex-col gap-0.5">
            <div class="flex items-center gap-2">
              <span class="text-xs font-mono text-muted-foreground">{{ app.id }}</span>
              <Badge :variant="app.statusVariant" class="text-[10px] py-0">
                {{ app.status }}
              </Badge>
            </div>
            <h4 class="text-sm font-semibold text-foreground">
              {{ app.title }}
            </h4>
            <p class="text-xs text-muted-foreground">
              {{ app.department }} • Filed on {{ app.date }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 self-end sm:self-center">
          <Button variant="ghost" size="sm" class="text-xs gap-1">
            <Eye class="size-3.5" />
            Details
          </Button>
        </div>
      </div>
    </CardContent>

    <CardFooter class="flex justify-between border-t border-border pt-4 text-xs text-muted-foreground">
      <span>Showing {{ applications.length }} of {{ applications.length }} applications</span>
      <NuxtLink to="/services" class="hover:underline flex items-center gap-1 text-primary font-medium">
        Browse More Services
        <ArrowUpRight class="size-3" />
      </NuxtLink>
    </CardFooter>
  </Card>
</template>
