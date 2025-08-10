import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import Checkout from "@/views/Checkout.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/all-products",
    name: "AllProducts",
    component: () => import("@/views/AllProducts.vue"),
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: Checkout,
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/LoginPage.vue"),
  },
  {
    path: "/register",
    name: "register",
    component: () => import("@/views/RegisterPage.vue"),
  },
  {
    path: "/product/:id",
    name: "ProductDetails",
    component: () => import("@/views/ProductDetails.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // لو رجعت بالباك، بيرجعك لنفس المكان
    if (savedPosition) {
      return savedPosition;
    } else {
      // أي صفحة جديدة تبدأ من فوق
      return { top: 0 };
    }
  },
});

export default router;
