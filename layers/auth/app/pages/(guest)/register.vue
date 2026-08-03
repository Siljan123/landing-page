<script setup lang="ts">
import { UserPlus, AlertCircle, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-vue-next'

const { register, error } = useAuth()
const form = reactive({ email: '', password: '', confirmPassword: '' })
const isLoading = ref(false)
const success = ref(false)
const validationError = ref('')

const handleRegister = async () => {
  validationError.value = ''
  if (!form.email || !form.password) {
    validationError.value = 'All fields are required.'
    return
  }
  if (form.password.length < 6) {
    validationError.value = 'Password must be at least 6 characters.'
    return
  }
  if (form.password !== form.confirmPassword) {
    validationError.value = 'Passwords do not match.'
    return
  }

  isLoading.value = true
  try {
    await register(form.email, form.password)
    success.value = true
    setTimeout(() => {
      navigateTo('/login')
    }, 1500)
  } catch (e: any) {
    console.error('Register failed:', e)
  } finally {
    isLoading.value = false
  }
}

definePageMeta({
  layout: 'guest',
})

useHead({
  title: 'Register - LGU Siljan Citizen Portal',
})
</script>

<template>
  <Card class="bg-card">
    <CardHeader class="flex flex-col gap-1 text-left">
      <CardTitle class="text-xl font-bold tracking-tight text-foreground">
        Create Citizen Account
      </CardTitle>
      <CardDescription class="text-xs text-muted-foreground">
        Register to access LGU Siljan official online services, filing, and tracking.
      </CardDescription>
    </CardHeader>

    <CardContent class="flex flex-col gap-4 pt-2">
      <Alert v-if="success" variant="success" class="py-2.5">
        <CheckCircle2 class="size-4" />
        <AlertTitle class="text-xs font-semibold">Account Created!</AlertTitle>
        <AlertDescription class="text-xs">
          Registration successful. Redirecting to login page...
        </AlertDescription>
      </Alert>

      <Alert v-if="validationError || error" variant="destructive" class="py-2.5">
        <AlertCircle class="size-4" />
        <AlertTitle class="text-xs font-semibold">Registration Error</AlertTitle>
        <AlertDescription class="text-xs">
          {{ validationError || error }}
        </AlertDescription>
      </Alert>

      <form @submit.prevent="handleRegister" class="flex flex-col gap-4">
        <div class="flex flex-col gap-1.5">
          <Label for="reg-email" class="text-xs font-medium text-foreground">Email Address</Label>
          <Input
            id="reg-email"
            type="email"
            v-model="form.email"
            placeholder="citizen@siljan.gov.ph"
            required
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <Label for="reg-password" class="text-xs font-medium text-foreground">Password</Label>
          <Input
            id="reg-password"
            type="password"
            v-model="form.password"
            placeholder="••••••••"
            required
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <Label for="confirm-password" class="text-xs font-medium text-foreground">Confirm Password</Label>
          <Input
            id="confirm-password"
            type="password"
            v-model="form.confirmPassword"
            placeholder="••••••••"
            required
          />
        </div>

        <Button type="submit" class="w-full mt-2" :disabled="isLoading || success">
          <Loader2 v-if="isLoading" class="animate-spin" data-icon="inline-start" />
          <UserPlus v-else data-icon="inline-start" />
          {{ isLoading ? 'Registering...' : 'Register Account' }}
        </Button>
      </form>
    </CardContent>

    <CardFooter class="flex justify-center border-t border-border bg-muted/30 py-3 text-xs text-muted-foreground">
      <span>Already have an account?</span>
      <NuxtLink to="/login" class="ml-1 font-semibold text-primary hover:underline flex items-center gap-0.5">
        <ArrowLeft class="size-3" />
        Sign In
      </NuxtLink>
    </CardFooter>
  </Card>
</template>