<script lang="ts" setup>
import DashboardInfoCard from "@/features/dashboard/components/DashboardInfoCard.vue";
import ResidentChart from "@/features/dashboard/components/ResidentChart.vue";
import FinancialChart from "@/features/dashboard/components/FinancialChart.vue";
import RecentActivities from "@/features/dashboard/components/RecentActivities.vue";
import { Users, Home, CreditCard, TrendingUp, Plus } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
</script>

<template>
  <section class="space-y-8 p-4 md:p-8 animate-in fade-in duration-500">
    <!-- Header Section -->
    <div
      class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
    >
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Ringkasan Dashboard</h1>
        <p class="text-muted-foreground">
          Selamat datang kembali, Pengurus RT. Berikut adalah statistik
          administrasi hari ini.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button
          class="rounded-xl shadow-sm cursor-pointer hover:scale-105 transition-transform"
        >
          <Plus class="mr-2 h-4 w-4" /> Tambah Warga
        </Button>
      </div>
    </div>

    <!-- Info Cards Grid -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <DashboardInfoCard
        title="Total Warga"
        value="1.240"
        :icon="Users"
        :trend="{ value: '12%', isUp: true }"
        description="dari bulan lalu"
      />
      <DashboardInfoCard
        title="Kepala Keluarga"
        value="382"
        :icon="Home"
        :trend="{ value: '5%', isUp: true }"
        description="dari bulan lalu"
      />
      <DashboardInfoCard
        title="Iuran Masuk"
        value="Rp 8.5jt"
        :icon="CreditCard"
        :trend="{ value: '2.4%', isUp: true }"
        description="target tercapai"
      />
      <DashboardInfoCard
        title="Mutasi Warga"
        value="12"
        :icon="TrendingUp"
        :trend="{ value: '2', isUp: false }"
        description="warga pindah"
      />
    </div>

    <!-- Charts & Lists Section -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Left Column: Statistics -->
      <div class="lg:col-span-2 space-y-6">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 h-full">
          <ResidentChart />
          <FinancialChart />
        </div>
      </div>

      <!-- Right Column: Activities -->
      <div class="lg:col-span-1">
        <RecentActivities class="h-full" />
      </div>
    </div>
  </section>
</template>
