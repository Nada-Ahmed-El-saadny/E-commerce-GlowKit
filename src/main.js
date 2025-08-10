import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import { createVuetify } from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useAuthStore } from "./stores/authStore";
import { useCartStore } from "./stores/cart";
import mitt from "mitt";

import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

const app = createApp(App);
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

const vuetify = createVuetify({ components, directives });
const Emitter = mitt();

app.use(router);
app.use(pinia);
app.use(vuetify);
app.provide("Emitter", Emitter);

let appMounted = false;

onAuthStateChanged(auth, async (firebaseUser) => {
  const authStore = useAuthStore();
  const cartStore = useCartStore();

  if (firebaseUser) {
    const plainUser = {
      uid: firebaseUser.uid,
      displayName: firebaseUser.displayName || "",
      email: firebaseUser.email || "",
      photoURL: firebaseUser.photoURL || "",
    };
    authStore.setUser(plainUser);
    await cartStore.handleAuthChange(plainUser);
  } else {
    authStore.clearUser();
    await cartStore.handleAuthChange(null);
  }

  if (!appMounted) {
    app.mount("#app");
    appMounted = true;
  }
});

// // src/main.js
// import { createApp } from "vue";
// import App from "./App.vue";
// import router from "./router";

// // Vuetify (keep your setup)
// import "vuetify/styles";
// import { createVuetify } from "vuetify";
// import * as components from "vuetify/components";
// import * as directives from "vuetify/directives";
// import "@mdi/font/css/materialdesignicons.css";

// // Pinia
// import { createPinia } from "pinia";
// import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

// // Firebase auth
// import { auth } from "./firebase";
// import { onAuthStateChanged } from "firebase/auth";
// import { useAuthStore } from "./stores/authStore";
// import { useCartStore } from "./stores/cart";

// // Emitter
// import mitt from "mitt";

// const app = createApp(App);

// // Pinia
// const pinia = createPinia();
// pinia.use(piniaPluginPersistedstate); // إذا ما بدك persist لأي ستور تاني، عدّليه لاحقًا
// app.use(pinia);

// // Vuetify
// const vuetify = createVuetify({ components, directives });
// app.use(vuetify);

// // Router
// app.use(router);

// // Emitter
// const Emitter = mitt();
// app.provide("Emitter", Emitter);

// // Mount control
// let appMounted = false;

// onAuthStateChanged(auth, async (firebaseUser) => {
//   const authStore = useAuthStore();
//   const cartStore = useCartStore();

//   if (firebaseUser) {
//     const plainUser = {
//       uid: firebaseUser.uid,
//       displayName: firebaseUser.displayName || "",
//       email: firebaseUser.email || "",
//       photoURL: firebaseUser.photoURL || "",
//     };
//     authStore.setUser(plainUser);

//     // تحميل الكارت من Firestore للمستخدم الحالي
//     try {
//       await cartStore.loadCartFromFirestore(plainUser.uid);
//     } catch (err) {
//       console.error("Error loading cart after auth:", err);
//     }
//   } else {
//     authStore.clearUser();
//     cartStore.clearCart();
//   }

//   if (!appMounted) {
//     app.mount("#app");
//     appMounted = true;
//   }
// });

// // fallback mount
// setTimeout(() => {
//   if (!appMounted) {
//     app.mount("#app");
//     appMounted = true;
//   }
// }, 3000);

// // src/main.js
// import { createApp } from "vue";
// import App from "./App.vue";
// import router from "./router";
// import { useCartStore } from "@/stores/cart";

// // Vuetify
// import "vuetify/styles";
// import { createVuetify } from "vuetify";
// import * as components from "vuetify/components";
// import * as directives from "vuetify/directives";
// import "@mdi/font/css/materialdesignicons.css";

// // Pinia
// import { createPinia } from "pinia";
// import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

// // Firebase auth
// import { auth } from "./firebase";
// import { onAuthStateChanged } from "firebase/auth";
// import { useAuthStore } from "./stores/authStore";

// // Emitter
// import mitt from "mitt";

// const app = createApp(App);

// // Pinia setup
// const pinia = createPinia();
// pinia.use(piniaPluginPersistedstate);
// app.use(pinia);

// // Vuetify setup
// const vuetify = createVuetify({
//   components,
//   directives,
// });
// app.use(vuetify);

// // Router
// app.use(router);

// // Provide emitter for components that use inject("Emitter")
// const Emitter = mitt();
// app.provide("Emitter", Emitter);

// // Wait for initial auth state then mount once
// let appMounted = false;

// onAuthStateChanged(auth, (firebaseUser) => {
//   const authStore = useAuthStore();

//   if (firebaseUser) {
//     // حوّلي لكائن بسيط قبل التخزين حتى لا يحصل خطأ reactivity
//     const plainUser = {
//       uid: firebaseUser.uid,
//       displayName: firebaseUser.displayName || "",
//       email: firebaseUser.email || "",
//       photoURL: firebaseUser.photoURL || "",
//     };
//     authStore.setUser(plainUser);
//   } else {
//     authStore.clearUser();
//   }

//   if (!appMounted) {
//     app.mount("#app");
//     appMounted = true;
//   }
// });

// // Fallback mount بعد 3 ثواني لو onAuthStateChanged ما نادتش (نادر)
// setTimeout(() => {
//   if (!appMounted) {
//     app.mount("#app");
//     appMounted = true;
//   }
// }, 3000);

// // src/main.js
// import { createApp } from "vue";
// import App from "./App.vue";
// import router from "./router";

// // Vuetify
// import "vuetify/styles";
// import { createVuetify } from "vuetify";
// import * as components from "vuetify/components";
// import * as directives from "vuetify/directives";
// import "@mdi/font/css/materialdesignicons.css";
// const vuetify = createVuetify({ components, directives });

// // Pinia
// import { createPinia } from "pinia";
// import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
// const pinia = createPinia();
// pinia.use(piniaPluginPersistedstate);

// // Firebase auth
// import { auth } from "./firebase";
// import { onAuthStateChanged } from "firebase/auth";
// import { useAuthStore } from "./stores/authStore";

// // Emitter
// import mitt from "mitt";
// const Emitter = mitt();

// const app = createApp(App);
// app.use(router);
// app.use(pinia);
// app.use(vuetify);
// app.provide("Emitter", Emitter);

// // تحقق من تسجيل الدخول
// onAuthStateChanged(auth, (user) => {
//   const authStore = useAuthStore();
//   if (user) {
//     authStore.setUser(user);
//   } else {
//     authStore.clearUser();
//   }
// });

// app.mount("#app");
