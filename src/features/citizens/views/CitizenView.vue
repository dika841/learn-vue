<script setup lang="ts">
import { h } from "vue";
import type { ColumnDef } from "@tanstack/vue-table";
import DataTable from "@/components/shared/data-table/DataTable.vue";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, MoreHorizontal, Pencil, Trash2, Eye, Users } from "lucide-vue-next";
import { ArrowUpDown } from "lucide-vue-next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Citizen } from "../store";
import { data } from "../store";

const columns: ColumnDef<Citizen>[] = [
  { accessorKey: "no", header: "No", cell: ({ row }) => row.index + 1 },
  {
    accessorKey: "name",
    header: ({ column }) => {
      return h(
        Button,
        {
          variant: "ghost",
          onClick: () => column.toggleSorting(column.getIsSorted() === "asc"),
        },
        () => ["Nama Warga", h(ArrowUpDown, { class: "ml-2 h-4 w-4" })],
      );
    },
    cell: ({ row }) =>
      h("div", { class: "font-semibold" }, row.getValue("name")),
  },
  {
    accessorKey: "nik",
    header: "NIK",
    cell: ({ row }) =>
      h(
        "code",
        { class: "text-xs bg-muted px-1.5 py-0.5 rounded font-mono" },
        row.getValue("nik"),
      ),
  },
  {
    accessorKey: "address",
    header: "Alamat",
    cell: ({ row }) =>
      h("div", { class: "truncate max-w-sm" }, row.getValue("address")),
  },
  {
    accessorKey: "age",
    header: "Umur",
    cell: ({ row }) => h("div", { class: "text-muted-foreground" }, `${row.getValue("age")} Thn`),
  },
  {
    accessorKey: "familyMemberCount",
    header: "Anggota",
    cell: ({ row }) => h("div", { class: "flex items-center" }, [
      h(Users, { class: "mr-1.5 h-3.5 w-3.5 text-muted-foreground" }),
      h("span", {}, row.getValue("familyMemberCount")),
    ]),
  },
  {
    accessorKey: "handphone",
    header: "No. HP",
  },
  {
    accessorKey: "occupation",
    header: "Pekerjaan",
    cell: ({ row }) => h("div", { class: "truncate max-w-[150px]" }, row.getValue("occupation")),
  },
  {
    accessorKey: "gender",
    header: "L/P",
    cell: ({ row }) =>
      row.getValue("gender") === "L" ? "Laki-laki" : "Perempuan",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      return h(
        Badge,
        {
          variant: status === "Tetap" ? "default" : "outline",
          class: "rounded-md px-2 py-0 font-medium",
        },
        () => status,
      );
    },
  },
  {
    id: "actions",
    header: "Tindakan",
    enableHiding: false,
    cell: ({ row }) => {
      const citizen = row.original;

      return h("div", { class: "flex" }, [
        h(DropdownMenu, {}, () => [
          h(DropdownMenuTrigger, { asChild: true }, () =>
            h(Button, { variant: "ghost", class: "h-8 w-8 p-0" }, () => [
              h("span", { class: "sr-only" }, "Open menu"),
              h(MoreHorizontal, { class: "h-4 w-4" }),
            ]),
          ),

          h(
            DropdownMenuContent,
            { align: "end", class: "w-48 rounded-xl" },
            () => [
              h(DropdownMenuLabel, {}, () => "Aksi"),

              h(
                DropdownMenuItem,
                {
                  onClick: () => console.log("Detail", citizen.id),
                },
                () => [
                  h(Eye, { class: "mr-2 h-4 w-4" }),
                  h("span", {}, "Detail Warga"),
                ],
              ),

              h(
                DropdownMenuItem,
                {
                  onClick: () => console.log("Edit", citizen.id),
                },
                () => [
                  h(Pencil, { class: "mr-2 h-4 w-4" }),
                  h("span", {}, "Edit Data"),
                ],
              ),

              h(DropdownMenuSeparator),

              h(
                DropdownMenuItem,
                {
                  class:
                    "text-destructive focus:text-destructive focus:bg-destructive/10",
                  onClick: () => console.log("Delete", citizen.id),
                },
                () => [
                  h(Trash2, { class: "mr-2 h-4 w-4" }),
                  h("span", {}, "Hapus Warga"),
                ],
              ),
            ],
          ),
        ]),
      ]);
    },
  },
];
</script>

<template>
  <section class="space-y-8 p-4 md:p-8 animate-in fade-in duration-500">
    <div
      class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
    >
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Data Warga</h1>
        <p class="text-muted-foreground">
          Berikut adalah data warga RT 01 / RW 05 terdaftar.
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
    <div class="bg-card border rounded-xl overflow-hidden shadow-sm">
      <DataTable :columns="columns" :data="data" />
    </div>
  </section>
</template>
