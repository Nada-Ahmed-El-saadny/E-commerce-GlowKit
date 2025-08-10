import { defineStore } from "pinia";
import { auth } from "@/firebase";
import { signOut } from "firebase/auth";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
  }),
  actions: {
    setUser(user) {
      this.user = user;
    },
    clearUser() {
      this.user = null;
    },
    async logout() {
      await signOut(auth);
      this.clearUser();
    },
  },
  persist: true,
});
