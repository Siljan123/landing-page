<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import * as z from 'zod'
import { Mail, Lock, LogIn, AlertCircle, ArrowRight, Loader2 } from 'lucide-vue-next'

const { login } = useAuth()
const isLoading = ref(false)
const errorMessage = ref('')

const formSchema = toTypedSchema(z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
}))

const form = useForm({ validationSchema: formSchema })

const onSubmit = form.handleSubmit(async (values: any) => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    await login(values.email, values.password)
    navigateTo('/dashboard')
  } catch (e: any) {
    errorMessage.value = e?.message || 'Invalid email or password. Please try again.'
  } finally {
    isLoading.value = false
  }
})

definePageMeta({
  layout: 'guest',
})

useHead({
  title: 'Sign In - LGU Siljan Citizen Portal',
})
</script>

<template>
  <Card class="bg-card">
    <CardHeader class="flex flex-col gap-1 text-center sm:text-left">
      <CardTitle class="text-xl font-bold tracking-tight text-foreground">
        Welcome Back
      </CardTitle>
      <CardDescription class="text-xs text-muted-foreground">
        Sign in to your official LGU Siljan citizen account to manage applications and services.
      </CardDescription>
    </CardHeader>

    <CardContent class="flex flex-col gap-4 pt-2">
      <Alert v-if="errorMessage" variant="destructive" class="py-2.5">
        <AlertCircle class="size-4" />
        <AlertTitle class="text-xs font-semibold">Authentication Failed</AlertTitle>
        <AlertDescription class="text-xs">{{ errorMessage }}</AlertDescription>
      </Alert>

      <form @submit="onSubmit" class="flex flex-col gap-4">
        <FormField v-slot="{ componentField, errors }" name="email">
          <FormItem class="flex flex-col gap-1.5">
            <Label for="email" class="text-xs font-medium text-foreground">Email Address</Label>
            <div class="relative flex items-center">
              <Input
                id="email"
                type="email"
                placeholder="citizen@siljan.gov.ph"
                v-bind="componentField"
                :class="{ 'border-destructive': errors.length }"
              />
            </div>
            <FormMessage class="text-xs text-destructive" />
          </FormItem>
        </FormField>

        <FormField v-slot="{ componentField, errors }" name="password">
          <FormItem class="flex flex-col gap-1.5">
            <div class="flex items-center justify-between">
              <Label for="password" class="text-xs font-medium text-foreground">Password</Label>
              <NuxtLink to="#" class="text-xs text-primary hover:underline font-medium">
                Forgot password?
              </NuxtLink>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              v-bind="componentField"
              :class="{ 'border-destructive': errors.length }"
            />
            <FormMessage class="text-xs text-destructive" />
          </FormItem>
        </FormField>

        <Button type="submit" class="w-full mt-2" :disabled="isLoading">
          <Loader2 v-if="isLoading" class="animate-spin" data-icon="inline-start" />
          <LogIn v-else data-icon="inline-start" />
          {{ isLoading ? 'Signing in...' : 'Sign In to Portal' }}
        </Button>
      </form>

      <div class="flex items-center gap-3 my-1">
        <Separator class="flex-1" />
        <span class="text-xs text-muted-foreground uppercase font-medium">Or</span>
        <Separator class="flex-1" />
      </div>

      <div class="flex flex-col gap-2">
        <Button variant="outline" class="w-full text-xs">
          Sign In with Government e-ID
        </Button>
      </div>
    </CardContent>

    <CardFooter class="flex justify-center border-t border-border bg-muted/30 py-3 text-xs text-muted-foreground">
      <span>Don't have an account?</span>
      <NuxtLink to="/register" class="ml-1 font-semibold text-primary hover:underline flex items-center gap-0.5">
        Create Account
        <ArrowRight class="size-3" />
      </NuxtLink>
    </CardFooter>
  </Card>
</template>
