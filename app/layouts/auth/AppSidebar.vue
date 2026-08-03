<script setup lang="ts">
  import {  computed } from 'vue'
  import {
    Building2,
    LayoutDashboard,
    FileText,
    FileCheck2,
    Settings,
    LogOut, 
    ChevronsUpDown,
    HelpCircle
  } from 'lucide-vue-next'

  const route = useRoute()
  const { user, logout, userRole, isAuthor } = useAuth()

 const formattedRole = computed(() => {
  return userRole.value ? userRole.value.toLowerCase() : ''
})

  const mainNav = [
    {
      title: 'Dashboard Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      title: 'My Applications',
      href: '/services/online-civil-registry',
      icon: FileText,
    },
    {
      title: 'News Updates',
      href: '/news-updates',
      icon: FileText,
    },
    {
      title: 'Permits & Licensing',
      href: '/business/permits-licensing',
      icon: FileCheck2,
    },
  ]
 const filteredMainNav = computed(() => {
  return mainNav.filter(item => {
    if (item.href === '/news-updates') {
      return isAuthor.value
    }
    return true
  })
})
  const secondaryNav = [
    {
      title: 'Profile & Settings',
      href: '/dashboard#settings',
      icon: Settings,
    },
    {
      title: 'Help & Support',
      href: 'mailto:support@siljan.gov.ph',
      icon: HelpCircle,
    },
  ]


  // Function to check if route is active (handles nested routes nicely)
  const isActive = (path:string) => {
    if (path === '/dashboard') {
      return route.path === path
    }
    if (path === '/news-updates') {
      return route.path === path
    }
    return route.path.startsWith(path)
  }

  const userInitials = computed(() => {
    if (!user.value?.email) return 'CU'
    return user.value.email.substring(0, 2).toUpperCase()
  })
  </script>

  <template>
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" as-child>
              <NuxtLink to="/dashboard" class="flex items-center gap-3">
                <div class="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs shrink-0">
                  <Building2 class="size-5" />
                </div>
                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-bold">LGU Siljan</span>
                  <span class="truncate text-xs text-muted-foreground">Citizen Portal</span>
                </div>
              </NuxtLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem v-for="item in filteredMainNav" :key="item.href">
                <SidebarMenuButton
                  as-child
                  :tooltip="item.title"
                  :is-active="isActive(item.href)"
                >
                  <NuxtLink :to="item.href">
                    <component :is="item.icon" />
                    <span>{{ item.title }}</span>
                  </NuxtLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      <SidebarContent>

      <SidebarGroup>
      <SidebarGroupLabel>Account & Support</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem v-for="item in secondaryNav" :key="item.href">
            <SidebarMenuButton
              as-child
              :tooltip="item.title"
              :is-active="isActive(item.href)"
            >
              <NuxtLink :to="item.href">
                <component :is="item.icon" />
                <span>{{ item.title }}</span>
              </NuxtLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
    </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger as-child>
                <SidebarMenuButton
                  size="lg"
                  class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar class="size-8 rounded-lg">
                    <AvatarFallback class="rounded-lg bg-primary/10 text-primary font-semibold text-xs">
                      {{ userInitials }}
                    </AvatarFallback>
                  </Avatar>
                  <div class="grid flex-1 text-left text-sm leading-tight">
                    <span class="truncate font-semibold">{{ user?.email }}</span>
                    <span class="truncate text-xs text-muted-foreground">
                      {{ formattedRole }}
                    </span>
                  </div>
                  <ChevronsUpDown class="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                class="w-[--reka-popper-anchor-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                :side-offset="4"
              >
                <DropdownMenuLabel class="p-0 font-normal">
                  <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar class="size-8 rounded-lg">
                      <AvatarFallback class="rounded-lg bg-primary/10 text-primary font-semibold text-xs">
                        {{ userInitials }}
                      </AvatarFallback>
                    </Avatar>
                    <div class="grid flex-1 text-left text-sm leading-tight">
                      <span class="truncate font-semibold">{{ user?.email }}</span>
                      <span v-if="formattedRole" class="truncate text-xs text-muted-foreground font-mono">
                        Role: {{ formattedRole }}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem as-child>
                    <NuxtLink to="/dashboard#settings">
                      <Settings data-icon="inline-start" />
                      Account Settings
                    </NuxtLink>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem @click="logout">
                  <LogOut data-icon="inline-start" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  </template>
