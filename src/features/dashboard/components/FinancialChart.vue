<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const financialStats = [
  { label: 'Terbayar', value: 'Rp 4.500.000', percentage: 75, color: 'bg-primary' },
  { label: 'Tunggakan', value: 'Rp 1.500.000', percentage: 25, color: 'bg-destructive/60' },
]
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Keuangan Iuran</CardTitle>
      <CardDescription>Status iuran bulan ini (Maret 2026).</CardDescription>
    </CardHeader>
    <CardContent class="space-y-6">
      <div class="h-3 w-full bg-muted rounded-full overflow-hidden flex">
        <div 
          v-for="item in financialStats" 
          :key="item.label"
          :class="['h-full transition-all duration-1000', item.color]"
          :style="{ width: `${item.percentage}%` }"
        />
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div v-for="item in financialStats" :key="item.label" class="space-y-1">
          <div class="flex items-center gap-2">
            <div :class="['w-2 h-2 rounded-full', item.color]" />
            <p class="text-[10px] text-muted-foreground uppercase tracking-wider">{{ item.label }}</p>
          </div>
          <p class="text-lg font-bold">{{ item.value }}</p>
          <p class="text-[10px] text-muted-foreground">{{ item.percentage }}% dari target</p>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
