<template>
  <div class="layout">
    <v-app class="position-relative">
      <CartDrawer v-if="!isAuthPage" />
      <AppNav v-if="!isAuthPage" />

      <v-main :style="{ paddingTop: isAuthPage ? '0' : '80px' }">
        <slot />
      </v-main>

      <AppFooter v-if="!isAuthPage" id="footer" />
    </v-app>
  </div>
</template>

<script>
import AppNav from "./AppNav.vue";
import AppFooter from "./AppFooter.vue";
import CartDrawer from "./CartDrawer.vue";

export default {
  data() {
    return {
      drawer: false,
    };
  },
  computed: {
    isAuthPage() {
      // return true لو المستخدم في صفحة login أو register
      return this.$route.name === "login" || this.$route.name === "register";
    },
  },
  components: {
    AppNav,
    AppFooter,
    CartDrawer,
  },
};
</script>
