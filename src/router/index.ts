import { createRouter, createWebHistory } from "vue-router";
import DashboardView from "@/features/dashboard/views/DashboardView.vue";
import DashboardLayout from "@/layouts/DashboardLayout.vue";
import CitizenView from "@/features/citizens/views/CitizenView.vue";

const routes = [
  {
    path: "/",
    name: "dashboard",
    component: DashboardLayout,
    children: [
      {
        path: "",
        name: "home",
        component: DashboardView,
      },
      {
        path: "/citizens",
        name: "citizens",
        component: CitizenView,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
