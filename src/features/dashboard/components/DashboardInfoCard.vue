<script lang="ts" setup>
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Component } from "vue";

interface Props {
  title: string;
  value: string | number;
  icon?: Component;
  trend?: {
    value: string;
    isUp: boolean;
  };
  description?: string;
  color?: string;
}

const props = defineProps<Props>();
</script>

<template>
  <Card class="relative overflow-hidden transition-all hover:shadow-lg dark:hover:shadow-primary/5">
    <CardHeader class="flex flex-row items-center justify-between pb-2 space-y-0">
      <CardTitle class="text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {{ title }}
      </CardTitle>
      <div v-if="icon" class="p-2 rounded-xl bg-primary/10 text-primary">
        <component :is="icon" class="w-4 h-4" />
      </div>
    </CardHeader>
    <CardContent>
      <div class="text-2xl font-bold tracking-tight">
        {{ value }}
      </div>
      <div class="flex items-center gap-2 mt-1">
        <p v-if="trend" :class="[
          'text-xs font-medium px-1.5 py-0.5 rounded-full',
          trend.isUp ? 'text-primary bg-primary/10' : 'text-destructive bg-destructive/10'
        ]">
          {{ trend.isUp ? '+' : '-' }}{{ trend.value }}
        </p>
        <p class="text-xs text-muted-foreground">
          {{ description }}
        </p>
      </div>
      
      <!-- Subtle background glow -->
      <div class="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/5 blur-3xl rounded-full" />
    </CardContent>
  </Card>
</template>
