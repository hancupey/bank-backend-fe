<template>
  <header class="app-header">
    <div class="header-left">
      <div class="logo">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
          <rect width="32" height="32" rx="8" fill="#1a73e8"/>
          <path d="M8 22V10h2v10h4v-6h2v6h4V10h2v12H8z" fill="#fff"/>
        </svg>
        <span class="logo-text">信贷管理系统</span>
      </div>
      <nav class="nav-tabs">
        <router-link
          v-for="tab in tabs"
          :key="tab.path"
          :to="tab.path"
          class="nav-tab"
          active-class="nav-tab--active"
        >
          {{ tab.label }}
        </router-link>
      </nav>
    </div>
    <div class="header-right">
      <span class="user-name">{{ authStore.user?.name ?? "" }}</span>
      <a class="logout-btn" href="javascript:;" @click.prevent="onLogout">退出登录</a>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const tabs = [
  { path: "/home", label: "首页" },
  { path: "/customers", label: "客户管理" },
  { path: "/credit", label: "授信管理" },
  { path: "/users", label: "用户管理" },
];

const onLogout = () => {
  if (confirm("确认退出登录吗？")) {
    authStore.logout();
    router.push("/login");
  }
};
</script>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  box-sizing: border-box;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 32px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.logo-text {
  font-size: 16px;
  font-weight: 600;
  color: #111;
  white-space: nowrap;
}

.nav-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-tab {
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 14px;
  color: #555;
  transition: all 0.2s;
  white-space: nowrap;
}

.nav-tab:hover {
  color: #1a73e8;
  background: #f0f6ff;
}

.nav-tab--active {
  color: #1a73e8;
  background: #e8f0fe;
  font-weight: 500;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.user-name {
  font-size: 14px;
  color: #333;
}

.logout-btn {
  font-size: 14px;
  color: #666;
  cursor: pointer;
  padding: 4px 10px;
  border-radius: 4px;
  transition: all 0.2s;
}

.logout-btn:hover {
  color: #d93025;
  background: #fef2f2;
}
</style>
