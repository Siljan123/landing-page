<script setup lang="ts">
definePageMeta({
  title: 'Dashboard',
  layout: 'auth',

})
</script>



<template>
  <div class="grid grid-cols-1 gap-4 py-8 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
    </Card>
    <Card class="p-4">1</Card>
    <Card class="p-4">2</Card>
    <Card class="p-4">4</Card>
  </div>

  <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <Card class="p-4 sm:col-span-2">
      wew
    </Card>
    <Card class="p-4">
      wew
    </Card>
  </div>
</template>