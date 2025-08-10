<template>
  <div class="nav-bar">
    <v-app-bar color="#AF6768" height="fit-content" app flat>
      <v-container>
        <!-- Desktop -->
        <v-row class="d-none d-md-flex" align="center">
          <v-col cols="4">
            <img
              src="@/assets/images/logo.png"
              alt="Logo"
              width="160"
              height="40"
            />
          </v-col>

          <v-col cols="5">
            <ul class="d-flex text-white gap-8 mb-0" style="list-style: none">
              <li
                :class="{ active: activeSection === 'home' }"
                @click="
                  setActive('home');
                  goToSection('banner');
                "
              >
                <router-link to="/" class="text-white text-decoration-none">
                  Home
                </router-link>
              </li>

              <li
                :class="{ active: activeSection === 'shop' }"
                @click="
                  setActive('shop');
                  goToSection('flash');
                "
              >
                Shop
              </li>

              <li
                :class="{ active: activeSection === 'product' }"
                @click="
                  setActive('product');
                  goToSection('best');
                "
              >
                Product
              </li>

              <li
                :class="{ active: activeSection === 'orders' }"
                @click="setActive('orders')"
              >
                <router-link
                  to="/checkout"
                  class="text-white text-decoration-none"
                >
                  Orders
                </router-link>
              </li>

              <li
                :class="{ active: activeSection === 'contact' }"
                @click="
                  setActive('contact');
                  goToSection('footer');
                "
              >
                Contact
              </li>
            </ul>
          </v-col>

          <v-col
            cols="3"
            class="text-white d-flex justify-end"
            style="gap: 40px"
          >
            <!-- Desktop Sign In / User -->
            <template v-if="!isLoggedIn">
              <router-link to="/login" class="text-decoration-none">
                <div class="d-flex flex-column align-center">
                  <v-icon color="white">mdi-account</v-icon>
                  <span style="color: white">Sign In</span>
                </div>
              </router-link>
            </template>

            <template v-else>
              <v-menu v-model="menu" offset-y>
                <template #activator="{ props }">
                  <div
                    v-bind="props"
                    class="d-flex flex-column align-center"
                    style="cursor: pointer"
                  >
                    <v-avatar size="32" color="white">
                      <span
                        class="text-uppercase"
                        style="color: #c5828b; font-weight: bold"
                      >
                        {{ userInitial }}
                      </span>
                    </v-avatar>
                    <span style="color: white">{{ user.displayName }}</span>
                  </div>
                </template>

                <v-list>
                  <v-list-item @click="logout">
                    <v-list-item-title>Log Out</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>

            <!-- Cart (desktop) -->
            <div
              class="d-flex flex-column align-center"
              style="cursor: pointer"
              @click="openCart"
            >
              <v-badge
                location="right top"
                :content="cartCount"
                color="red"
                offset-x="-14"
              />
              <v-icon>mdi-cart</v-icon>
              <span>Cart</span>
            </div>
          </v-col>
        </v-row>

        <!-- Mobile -->
        <v-row class="d-flex d-md-none justify-space-between align-center">
          <v-col cols="2">
            <v-app-bar-nav-icon @click="drawer = !drawer" class="text-white" />
          </v-col>

          <v-col cols="6" class="text-white font-weight-bold text-h6"
            ><img
              src="@/assets/images/logo.png"
              alt="Logo"
              width="130"
              height="30"
          /></v-col>

          <v-col
            cols="4"
            class="text-white d-flex justify-end"
            style="gap: 20px"
          >
            <!-- MOBILE: Sign In / Avatar -->
            <template v-if="!isLoggedIn">
              <router-link
                to="/login"
                class="text-decoration-none d-flex align-center"
              >
                <v-icon color="white">mdi-account</v-icon>
              </router-link>
            </template>

            <template v-else>
              <!-- small avatar with menu -->
              <v-menu v-model="menuMobile" offset-y>
                <template #activator="{ props }">
                  <div
                    v-bind="props"
                    class="d-flex align-center"
                    style="cursor: pointer"
                  >
                    <v-avatar size="28" color="white" class="mr-2">
                      <span
                        class="text-uppercase"
                        style="color: #c5828b; font-weight: bold"
                      >
                        {{ userInitial }}
                      </span>
                    </v-avatar>
                  </div>
                </template>

                <v-list>
                  <v-list-item>
                    <v-list-item-title class="font-weight-bold">{{
                      user.displayName
                    }}</v-list-item-title>
                  </v-list-item>
                  <v-divider />
                  <v-list-item @click="logout">
                    <v-list-item-title>Log Out</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>

            <!-- Cart (mobile) with badge -->
            <v-badge :content="cartCount" color="red" offset-x="-8">
              <v-icon @click="openCart" style="cursor: pointer"
                >mdi-cart</v-icon
              >
            </v-badge>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>

    <!-- Navigation Drawer for mobile -->
    <v-navigation-drawer
      v-model="drawer"
      temporary
      app
      color="#c5828b"
      style="margin-top: 64px"
    >
      <v-list nav dense>
        <v-list-item
          :class="{ active: activeSection === 'home' }"
          @click="
            setActive('home');
            goToSection('banner');
            drawer = false;
          "
        >
          <v-list-item-title class="text-white">Home</v-list-item-title>
        </v-list-item>

        <v-list-item
          :class="{ active: activeSection === 'shop' }"
          @click="
            setActive('shop');
            goToSection('flash');
            drawer = false;
          "
        >
          <v-list-item-title class="text-white">Shop</v-list-item-title>
        </v-list-item>

        <v-list-item
          :class="{ active: activeSection === 'product' }"
          @click="
            setActive('product');
            goToSection('best');
            drawer = false;
          "
        >
          <v-list-item-title class="text-white">Product</v-list-item-title>
        </v-list-item>

        <v-list-item
          :class="{ active: activeSection === 'orders' }"
          @click="
            setActive('orders');
            $router.push('/checkout');
            drawer = false;
          "
        >
          <v-list-item-title class="text-white">Orders</v-list-item-title>
        </v-list-item>

        <v-list-item
          :class="{ active: activeSection === 'contact' }"
          @click="
            setActive('contact');
            goToSection('footer');
            drawer = false;
          "
        >
          <v-list-item-title class="text-white">Contact</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/authStore";
import { useCartStore } from "@/stores/cart";

export default {
  inject: ["Emitter"],
  data() {
    return {
      activeSection: "home",
      drawer: false,
      menu: false, // desktop menu
      menuMobile: false, // mobile menu
    };
  },
  computed: {
    user() {
      const authStore = useAuthStore();
      return authStore.user;
    },
    userInitial() {
      return this.user?.displayName?.charAt(0).toUpperCase() || "";
    },
    isLoggedIn() {
      return !!this.user;
    },
    cartCount() {
      const cartStore = useCartStore();
      // return number of quantity
      // return cartStore.items.reduce((sum, it) => sum + (it.quantity || 0), 0);
      // return number of products
      return cartStore.items.length;
    },
  },
  methods: {
    openCart() {
      this.Emitter.emit("openCart");
    },
    logout() {
      const authStore = useAuthStore();
      authStore.logout();
      this.menu = false;
      this.menuMobile = false;
    },
    goToSection(sectionId) {
      if (this.$route.path !== "/") {
        this.$router.push({ path: "/", query: { section: sectionId } });
      } else {
        this.scrollNow(sectionId);
      }
    },
    scrollNow(sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },

    setActive(section) {
      this.activeSection = section;
    },
  },
};
</script>

<style scoped>
ul li.active {
  color: black;
}
ul li.active a {
  color: black !important;
}
ul li {
  cursor: pointer;
}

ul.gap-8 li {
  margin-right: 40px;
}

.v-list-item.active .v-list-item-title {
  color: black !important;
  font-weight: bold;
}
</style>
