<script setup lang="ts">
import { Megaphone, ChevronRight, ArrowUpRight, Users, Building2, Compass, GraduationCap } from 'lucide-vue-next'

interface ActionLink {
  label: string
}
interface ActionCategory {
  title: string
  icon: any
  iconBg: string
  iconColor: string
  links: ActionLink[]
}

const announcement = {
  title: 'Scheduled Preventive Power Maintenance',
  message:
    'Expect localized interruptions across District 2 on July 15, 2026, from 8:00 AM to 4:00 PM.',
}

const categories: ActionCategory[] = [
  {
    title: 'For Residents',
    icon: Users,
    iconBg: 'bg-blue-50 dark:bg-blue-950/50',
    iconColor: 'text-blue-600 dark:text-blue-400',
    links: [
      { label: 'Apply for Senior Citizen or PWD ID' },
      { label: 'Find Nearest Local Health Center' },
      { label: 'Process Local Scholarship Programs' },
    ],
  },
  {
    title: 'For Businesses',
    icon: Building2,
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    links: [
      { label: 'Renew Business Permit Online' },
      { label: 'View Active Bids & Procurement Notices' },
      { label: 'Investigate Local Economic Incentives' },
    ],
  },
  {
    title: 'For Visitors',
    icon: Compass,
    iconBg: 'bg-amber-50 dark:bg-amber-950/50',
    iconColor: 'text-amber-600 dark:text-amber-400',
    links: [
      { label: 'Explore Local Destinations & Heritage' },
      { label: 'Check Annual Festival & Events Calendar' },
      { label: 'Browse DOT Accredited Hotels & Dining' },
    ],
  },
  {
    title: 'For Scholars & Youth',
    icon: GraduationCap,
    iconBg: 'bg-indigo-50 dark:bg-indigo-950/50',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    links: [
      { label: 'LGU Educational Assistance Portal' },
      { label: 'Join SK Youth & Leadership Councils' },
      { label: 'Sports Development & Training Calendars' },
    ],
  },
]
</script>

<template>
  <section
    class="bg-slate-50 top-0 min-h-175 dark:bg-slate-950/40 px-6 py-8 transition-colors duration-300"
  >
    <!-- Heading -->
    <div class="mx-auto mb-10 mt-10 max-w-2xl text-center">
      <h2 class="text-3xl font-extrabold text-slate-900 dark:text-white">Direct Action Center</h2>
      <p class="mt-2 text-slate-500 dark:text-slate-400">
        Tailored transactions organized intuitively by your direct needs.
      </p>
    </div>

    <!-- Category cards -->
    <div
      class="mx-auto grid max-w-7xl grid-cols-1 p-2 gap-6 mt-10 justify-items-center sm:grid-cols-2 lg:grid-cols-4"
    >
      <Card
        v-for="category in categories"
        :key="category.title"
        class="w-full flex flex-col rounded-sm shadow-sm transition hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700"
      >
        <CardHeader>
          <div
            class="mb-4 flex h-12 w-12 items-center justify-center rounded-full"
            :class="category.iconBg"
          >
            <component :is="category.icon" class="h-6 w-6" :class="category.iconColor" />
          </div>
          <CardTitle class="text-lg font-bold text-slate-900 dark:text-white">
            {{ category.title }}
          </CardTitle>
        </CardHeader>

        <CardContent class="flex-1">
          <ul class="space-y-3">
            <li v-for="link in category.links" :key="link.label">
              <a
                href="#"
                class="flex items-start gap-1 text-sm text-slate-600 dark:text-slate-400 transition hover:text-blue-600 dark:hover:text-blue-400"
              >
                <ChevronRight class="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                <span>{{ link.label }}</span>
              </a>
            </li>
          </ul>
        </CardContent>

        <CardFooter>
          <Button as-child variant="default" class="w-full rounded-2xl">
            <NuxtLink to="/" class="flex items-center justify-center gap-1">
              more <ArrowUpRight class="h-4 w-4" />
            </NuxtLink>
          </Button>
        </CardFooter>
      </Card>
    </div>

    <hr class="border border-gray-300 mt-10 px-5 max-w-7xl mx-auto" />

    <!-- FAQ / Accordion section -->
    <div class="mx-auto mt-10 max-w-3xl">
      <Accordion type="single" collapsible class="w-full" default-value="item-1">
        <AccordionItem value="item-1">
          <AccordionTrigger>Product Information</AccordionTrigger>
          <AccordionContent>
            <p>
              Our flagship product combines cutting-edge technology with sleek
              design. Built with premium materials, it offers unparalleled
              performance and reliability.
            </p>
            <p class="mt-2">
              Key features include advanced processing capabilities, and an
              intuitive user interface designed for both beginners and experts.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Shipping Details</AccordionTrigger>
          <AccordionContent>
            <p>
              We offer worldwide shipping through trusted courier partners.
              Standard delivery takes 3-5 business days, while express shipping
              ensures delivery within 1-2 business days.
            </p>
            <p class="mt-2">
              All orders are carefully packaged and fully insured. Track your
              shipment in real-time through our dedicated tracking portal.
            </p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Return Policy</AccordionTrigger>
          <AccordionContent>
            <p>
              We stand behind our products with a comprehensive 30-day return
              policy. If you're not completely satisfied, simply return the
              item in its original condition.
            </p>
            <p class="mt-2">
              Our hassle-free return process includes free return shipping and
              full refunds processed within 48 hours of receiving the returned
              item.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
</template>