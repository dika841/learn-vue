<script setup lang="ts">
import type { SidebarProps } from "@/components/ui/sidebar";

import {
  Bot,
  GalleryVerticalEnd,
  Settings2,
  Users,
  Wallet,
  FileText,
  Megaphone,
  LayoutDashboard,
} from "lucide-vue-next";
import NavMain from "@/components/NavMain.vue";
import NavProjects from "@/components/NavProjects.vue";
import NavUser from "@/components/NavUser.vue";
import TeamSwitcher from "@/components/TeamSwitcher.vue";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsible: "icon",
});

const data = {
  user: {
    name: "Pengurus RT",
    email: "admin@rt02.desa.id",
    avatar: "/avatars/admin.jpg",
  },
  teams: [
    {
      name: "RT 02 / RW 01",
      logo: GalleryVerticalEnd,
      plan: "Warga Digital",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Kependudukan",
      url: "#",
      icon: Users,
      items: [
        {
          title: "Data Warga",
          url: "/citizens",
        },
        {
          title: "Kartu Keluarga",
          url: "/family-cards",
        },
        {
          title: "Mutasi Warga",
          url: "/mutations",
        },
      ],
    },
    {
      title: "Keuangan & Kas",
      url: "#",
      icon: Wallet,
      items: [
        {
          title: "Iuran Warga",
          url: "/dues",
        },
        {
          title: "Kas RT/RW",
          url: "/cash",
        },
        {
          title: "Laporan Keuangan",
          url: "/reports",
        },
      ],
    },
    {
      title: "Layanan & Surat",
      url: "#",
      icon: FileText,
      items: [
        {
          title: "Pengajuan Surat",
          url: "/letters",
        },
        {
          title: "Pengaduan Warga",
          url: "/complaints",
        },
        {
          title: "Inventaris RT",
          url: "/assets",
        },
      ],
    },
    {
      title: "Informasi",
      url: "#",
      icon: Megaphone,
      items: [
        {
          title: "Pengumuman",
          url: "/announcements",
        },
        {
          title: "Agenda Kegiatan",
          url: "/events",
        },
      ],
    },
  ],
  projects: [
    {
      name: "Profil RT/RW",
      url: "/profile",
      icon: Settings2,
    },
    {
      name: "Manajemen User",
      url: "/users",
      icon: Bot,
    },
  ],
};
</script>

<template>
  <Sidebar v-bind="props">
    <SidebarHeader>
      <TeamSwitcher :teams="data.teams" />
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="data.navMain" />
      <NavProjects :projects="data.projects" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="data.user" />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>
