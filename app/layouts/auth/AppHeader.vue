<script setup lang="ts">
import { computed } from 'vue'
import {
  Search,
  Bell,
  ShieldCheck,
  ArrowLeft,
  User,
  Settings,
  LogOut,
  ChevronDown
} from 'lucide-vue-next'
import { SidebarTrigger } from '~~/shared/components/ui/sidebar'
import { Separator } from '~~/shared/components/ui/separator'
import { Input } from '~~/shared/components/ui/input'
import { Badge } from '~~/shared/components/ui/badge'
import { Button } from '~~/shared/components/ui/button'

defineProps<{
  title?: string
  description?: string
}>()

const { user, logout } = useAuth()

const userInitials = computed(() => {
  if (!user.value?.email) return 'C'
  return user.value.email.substring(0, 1).toUpperCase()
})
</script>

<template>
  <header class="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/95 backdrop-blur-md px-4 sm:px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-16">
    <div class="flex items-center gap-2">
      <SidebarTrigger class="-ml-1" />
      <Separator orientation="vertical" class="mr-2 h-4" />

      <div class="flex items-center gap-2">
        <span class="text-sm font-semibold tracking-tight text-foreground">
          {{ title || 'LGU Siljan' }}
        </span>
      
      </div>
        <div class="relative hidden md:flex items-center w-56 lg:w-64">
        <Search class="absolute left-3 size-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search permits, tax, services..."
          class="pl-9 h-9 text-xs"
        />
      </div>
    </div>

    <!-- Quick Search & Actions -->
    <div class="flex items-center gap-3">
    

      <Button variant="outline" size="icon" class="relative size-9">
        <Bell class="size-4 text-foreground" />
        <span class="absolute -top-0.5 -right-0.5 flex size-2 rounded-full bg-primary" />
      </Button>


      <!-- Profile Dropdown Menu -->
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" class="flex items-center gap-2 px-2 py-1.5 h-9">
            <Avatar class="size-7 rounded-full">
              <AvatarFallback class="rounded-full bg-primary/10 text-primary font-semibold text-xs">
                {{ userInitials }}
              </AvatarFallback>
            </Avatar>
            <ChevronDown class="size-3.5 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent class="w-56 rounded-lg" align="end" :side-offset="8">
          <DropdownMenuLabel class="font-normal p-2">
            <div class="flex flex-col gap-1">
              <p class="text-xs font-semibold text-foreground truncate">
                {{ user?.email || 'Citizen User' }}
              </p>
              <p class="text-[11px] text-muted-foreground">
                Authenticated Account
              </p>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuItem as-child>
              <NuxtLink to="/dashboard#profile">
                <User data-icon="inline-start" />
                <span>My Profile</span>
              </NuxtLink>
            </DropdownMenuItem>

            <DropdownMenuItem as-child>
              <NuxtLink to="/dashboard#settings">
                <Settings data-icon="inline-start" />
                <span>Account Settings</span>
              </NuxtLink>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem @click="logout" class="text-destructive focus:text-destructive">
            <LogOut data-icon="inline-start" />
            <span>Sign Out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  </header>
</template>
