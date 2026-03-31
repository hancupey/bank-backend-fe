<template>
  <AppHeader v-if="!isLoginPage" />
  <main class="app-main">
    <router-view />
  </main>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import AppHeader from "./components/AppHeader.vue";

const route = useRoute();
const isLoginPage = computed(() => route.name === "Login");
</script>

<style scoped>
.app-main {
  padding: 0;
}
</style>
