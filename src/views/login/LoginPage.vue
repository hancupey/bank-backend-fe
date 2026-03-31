<template>
  <div class="login-page">
    <div class="login-left">
      <div class="brand">
        <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
          <rect width="80" height="80" rx="20" fill="#1a73e8"/>
          <path d="M20 55V25h5v25h10V35h5v15h10V25h5v30H20z" fill="#fff"/>
        </svg>
        <h1 class="brand-title">信贷管理系统</h1>
        <p class="brand-desc">Bank Credit Management System</p>
      </div>
      <div class="brand-footer">
        <p>安全 · 高效 · 智能</p>
      </div>
    </div>
    <div class="login-right">
      <div class="login-card">
        <div class="login-tabs">
          <button
            class="login-tab"
            :class="{ 'login-tab--active': loginMode === 'account' }"
            @click="loginMode = 'account'"
          >
            账号登录
          </button>
          <button
            class="login-tab"
            :class="{ 'login-tab--active': loginMode === 'qrcode' }"
            @click="loginMode = 'qrcode'"
          >
            扫码登录
          </button>
        </div>

        <form v-if="loginMode === 'account'" class="login-form" @submit.prevent="onLogin">
          <div class="form-group">
            <label>用户名</label>
            <input
              v-model="username"
              type="text"
              placeholder="请输入用户名"
              autocomplete="username"
            />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input
              v-model="password"
              type="password"
              placeholder="请输入密码"
              autocomplete="current-password"
            />
          </div>
          <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
          <button class="login-btn" type="submit" :disabled="submitting">
            {{ submitting ? "登录中..." : "登 录" }}
          </button>
          <div class="test-hint">
            测试账号：admin / admin123
          </div>
        </form>

        <div v-else class="qrcode-panel">
          <div class="qrcode-box">
            <svg viewBox="0 0 200 200" width="180" height="180">
              <rect width="200" height="200" fill="#f5f5f5" rx="8"/>
              <rect x="20" y="20" width="60" height="60" fill="#333" rx="4"/>
              <rect x="28" y="28" width="44" height="44" fill="#fff" rx="2"/>
              <rect x="36" y="36" width="28" height="28" fill="#333" rx="2"/>
              <rect x="120" y="20" width="60" height="60" fill="#333" rx="4"/>
              <rect x="128" y="28" width="44" height="44" fill="#fff" rx="2"/>
              <rect x="136" y="36" width="28" height="28" fill="#333" rx="2"/>
              <rect x="20" y="120" width="60" height="60" fill="#333" rx="4"/>
              <rect x="28" y="128" width="44" height="44" fill="#fff" rx="2"/>
              <rect x="36" y="136" width="28" height="28" fill="#333" rx="2"/>
              <rect x="90" y="90" width="20" height="20" fill="#333" rx="2"/>
              <rect x="120" y="120" width="20" height="20" fill="#333" rx="2"/>
              <rect x="150" y="120" width="20" height="20" fill="#333" rx="2"/>
              <rect x="120" y="150" width="20" height="20" fill="#333" rx="2"/>
              <rect x="150" y="150" width="20" height="20" fill="#333" rx="2"/>
              <rect x="90" y="120" width="20" height="20" fill="#333" rx="2"/>
              <rect x="90" y="150" width="20" height="20" fill="#333" rx="2"/>
              <rect x="120" y="90" width="20" height="20" fill="#333" rx="2"/>
              <rect x="150" y="90" width="20" height="20" fill="#333" rx="2"/>
              <rect x="90" y="20" width="20" height="20" fill="#333" rx="2"/>
              <rect x="90" y="50" width="20" height="20" fill="#333" rx="2"/>
              <rect x="20" y="90" width="20" height="20" fill="#333" rx="2"/>
              <rect x="50" y="90" width="20" height="20" fill="#333" rx="2"/>
            </svg>
          </div>
          <p class="qrcode-tip">请使用银行APP扫描二维码登录</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../../stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const loginMode = ref<"account" | "qrcode">("account");
const username = ref("");
const password = ref("");
const errorMsg = ref("");
const submitting = ref(false);

const onLogin = async () => {
  errorMsg.value = "";
  if (!username.value || !password.value) {
    errorMsg.value = "请输入用户名和密码";
    return;
  }
  submitting.value = true;
  await new Promise((r) => setTimeout(r, 300));
  const ok = authStore.login(username.value, password.value);
  submitting.value = false;
  if (ok) {
    router.push("/home");
  } else {
    errorMsg.value = "用户名或密码错误";
  }
};
</script>

<style scoped>
.login-page {
  display: flex;
  height: 100vh;
  width: 100vw;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1a73e8 0%, #0d47a1 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  padding: 40px;
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.brand-title {
  font-size: 36px;
  font-weight: 700;
  margin: 0;
  letter-spacing: 4px;
}

.brand-desc {
  font-size: 16px;
  opacity: 0.8;
  margin: 0;
  letter-spacing: 1px;
}

.brand-footer {
  position: absolute;
  bottom: 40px;
}

.brand-footer p {
  font-size: 14px;
  opacity: 0.6;
  margin: 0;
  letter-spacing: 8px;
}

.login-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7f9fc;
  padding: 40px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: #fff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
}

.login-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 28px;
  border-bottom: 1px solid #eee;
}

.login-tab {
  flex: 1;
  padding: 10px 0;
  font-size: 15px;
  color: #888;
  background: none;
  border: none;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.login-tab:hover {
  color: #333;
}

.login-tab--active {
  color: #1a73e8;
  border-bottom-color: #1a73e8;
  font-weight: 500;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 14px;
  color: #555;
}

.form-group input {
  padding: 10px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-group input:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 3px rgba(26, 115, 232, 0.1);
}

.error-msg {
  color: #d93025;
  font-size: 13px;
  margin: 0;
}

.login-btn {
  padding: 12px;
  background: #1a73e8;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 4px;
}

.login-btn:hover {
  background: #1557b0;
}

.login-btn:disabled {
  background: #a8c7fa;
  cursor: not-allowed;
}

.test-hint {
  text-align: center;
  font-size: 12px;
  color: #aaa;
  margin: 0;
}

.qrcode-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px 0;
}

.qrcode-box {
  padding: 10px;
  border: 1px solid #eee;
  border-radius: 8px;
  background: #fafafa;
}

.qrcode-tip {
  font-size: 14px;
  color: #888;
  margin: 0;
}
</style>
