<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const activities = [
  {
    id: 1,
    user: 'Budi Santoso',
    action: 'Mengajukan surat pengantar domisili',
    time: '2 jam yang lalu',
    status: 'Pending',
  },
  {
    id: 2,
    user: 'Siti Aminah',
    action: 'Membayar iuran bulanan',
    time: '5 jam yang lalu',
    status: 'Success',
  },
  {
    id: 3,
    user: 'Sistem',
    action: 'Pengumuman kerja bakti hari Minggu',
    time: 'Yesterday',
    status: 'Info',
  },
]

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'Success': return 'default'
    case 'Pending': return 'secondary'
    default: return 'outline'
  }
}
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Aktivitas Terbaru</CardTitle>
      <CardDescription>Update terbaru dari warga dan sistem.</CardDescription>
    </CardHeader>
    <CardContent>
      <div class="space-y-6">
        <div v-for="item in activities" :key="item.id" class="flex items-start gap-4">
          <Avatar class="w-8 h-8 rounded-lg">
            <AvatarFallback class="bg-primary/10 text-primary text-xs">{{ item.user.charAt(0) }}</AvatarFallback>
          </Avatar>
          <div class="flex-1 space-y-1">
            <div class="flex items-center justify-between">
              <p class="text-sm font-semibold leading-none">{{ item.user }}</p>
              <Badge :variant="getStatusVariant(item.status)" class="text-[10px] px-1.5 py-0">
                {{ item.status }}
              </Badge>
            </div>
            <p class="text-sm text-muted-foreground">{{ item.action }}</p>
            <p class="text-[10px] text-muted-foreground/60">{{ item.time }}</p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
