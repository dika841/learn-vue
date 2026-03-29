<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const demographics = [
  { label: '0-12 th (Anak-anak)', value: 150, percentage: 15, color: 'bg-primary' },
  { label: '13-18 th (Remaja)', value: 120, percentage: 12, color: 'bg-primary/80' },
  { label: '19-50 th (Dewasa)', value: 580, percentage: 58, color: 'bg-primary/60' },
  { label: '51+ th (Lansia)', value: 150, percentage: 15, color: 'bg-primary/40' },
]
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Demografi Usia</CardTitle>
      <CardDescription>Komposisi warga berdasarkan kelompok usia.</CardDescription>
    </CardHeader>
    <CardContent class="space-y-4">
      <div v-for="item in demographics" :key="item.label" class="space-y-1.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-medium">{{ item.label }}</span>
          <span class="text-muted-foreground">{{ item.value }} Jiwa</span>
        </div>
        <div class="h-2 w-full bg-muted rounded-full overflow-hidden">
          <div 
            :class="['h-full rounded-full transition-all duration-1000', item.color]"
            :style="{ width: `${item.percentage}%` }"
          />
        </div>
      </div>
    </CardContent>
  </Card>
</template>
