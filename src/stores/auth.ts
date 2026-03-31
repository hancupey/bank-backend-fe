import { defineStore } from "pinia";
import { ref } from "vue";

interface User {
  username: string;
  name: string;
}

const MOCK_USERS: Record<string, { password: string; name: string }> = {
  admin: { password: "admin123", name: "管理员" },
  test: { password: "test123", name: "测试用户" },
};

export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);

  const isLoggedIn = () => {
    return !!user.value;
  };

  const login = (username: string, password: string): boolean => {
    const mock = MOCK_USERS[username];
    if (mock && mock.password === password) {
      user.value = { username, name: mock.name };
      sessionStorage.setItem("auth_user", JSON.stringify(user.value));
      return true;
    }
    return false;
  };

  const logout = () => {
    user.value = null;
    sessionStorage.removeItem("auth_user");
  };

  const restore = () => {
    const stored = sessionStorage.getItem("auth_user");
    if (stored) {
      try {
        user.value = JSON.parse(stored);
      } catch {
        user.value = null;
      }
    }
  };

  return { user, isLoggedIn, login, logout, restore };
});
