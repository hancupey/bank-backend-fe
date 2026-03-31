import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import { useAuthStore } from "../stores/auth";
import LoginPage from "../views/login/LoginPage.vue";
import HomePage from "../views/home/HomePage.vue";
import CustomerListPage from "../views/customers/CustomerListPage.vue";
import CustomerFormPage from "../views/customers/CustomerFormPage.vue";
import CreditPage from "../views/credit/CreditPage.vue";
import UserPage from "../views/users/UserPage.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: LoginPage,
    meta: { public: true },
  },
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/home",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/customers",
    name: "CustomerList",
    component: CustomerListPage,
  },
  {
    path: "/customers/new",
    name: "CustomerCreate",
    component: CustomerFormPage,
    props: { mode: "create" },
  },
  {
    path: "/customers/:id",
    name: "CustomerEdit",
    component: CustomerFormPage,
    props: (route) => ({ mode: "edit", id: Number(route.params.id) }),
  },
  {
    path: "/credit",
    name: "Credit",
    component: CreditPage,
  },
  {
    path: "/users",
    name: "Users",
    component: UserPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();
  authStore.restore();
  if (to.meta.public) {
    next();
  } else if (!authStore.isLoggedIn()) {
    next({ name: "Login" });
  } else {
    next();
  }
});

export default router;
