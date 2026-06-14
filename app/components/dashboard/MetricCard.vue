<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  subValue?: string
}>()
</script>

<template>
  <div class="p-6 bg-card border rounded-xl shadow-sm">
    <p class="text-sm font-medium text-muted-foreground">{{ label }}</p>
    <h3 class="text-2xl font-bold mt-2">{{ value }}</h3>
    <p v-if="subValue" class="text-xs text-muted-foreground mt-1">{{ subValue }}</p>
  </div>
</template>