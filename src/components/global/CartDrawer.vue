<template>
  <div class="drawer">
    <v-navigation-drawer
      location="right"
      temporary
      v-model="drawer"
      app
      width="360"
    >
      <!-- Toolbar -->
      <v-toolbar flat color="#AF6768">
        <v-toolbar-title class="text-white">Your Cart</v-toolbar-title>
        <v-spacer />
        <v-btn icon @click="drawer = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>

      <!-- Cart Items -->
      <v-list class="pa-4">
        <v-list-item
          v-for="(item, index) in cartItems"
          :key="index"
          class="mb-4 pa-2 rounded-lg"
        >
          <v-row no-gutters>
            <!-- صورة المنتج -->
            <v-col cols="4">
              <v-img
                :src="item.product.images[0]"
                height="60"
                class="rounded"
                cover
              ></v-img>
            </v-col>

            <!-- بيانات المنتج -->
            <v-col cols="8" class="pl-3">
              <div class="font-weight-medium text-body-1">
                {{ item.product.title }}
              </div>

              <div class="text-caption grey--text">
                Quantity: {{ item.quantity }}
              </div>

              <div class="text-caption font-weight-bold mt-1">
                {{ getDiscountedPrice(item.product) }} EGP
              </div>

              <v-btn
                icon
                size="x-small"
                color="red"
                @click="cartStore.removeFromCart(item.product.id)"
              >
                <v-icon size="16">mdi-delete</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-list-item>

        <!-- Empty cart message -->
        <div v-if="!cartItems.length" class="text-center mt-8 grey--text">
          Cart is empty
        </div>
      </v-list>

      <v-divider class="my-4" />

      <!-- إجمالي السعر -->
      <div class="px-4 pb-4" v-if="cartItems.length">
        <div class="d-flex justify-space-between font-weight-bold mb-3">
          <span>Total:</span>
          <span>{{ cartTotal }} EGP</span>
        </div>

        <v-btn color="#AF6768" block @click="$router.push('/checkout')">
          Check out
        </v-btn>

        <v-btn
          block
          class="mt-3"
          variant="outlined"
          style="border: 1px solid black; color: black"
          @click="cartStore.clearCart"
        >
          Clear Cart
        </v-btn>
      </div>
    </v-navigation-drawer>
  </div>
</template>

<script>
import { useCartStore } from "@/stores/cart";

export default {
  name: "CartDrawer",
  inject: ["Emitter"],
  data: () => ({
    drawer: false,
    cartStore: useCartStore(),
  }),
  computed: {
    cartItems() {
      return this.cartStore.items;
    },
    cartTotal() {
      return this.cartStore.items.reduce((sum, item) => {
        const prod = item.product ?? item;
        const qty = Number(item.quantity || 1);
        const discounted = this.getDiscountedPrice(prod);
        return sum + discounted * qty;
      }, 0);
    },
  },
  mounted() {
    this.Emitter.on("openCart", () => {
      this.drawer = true;
    });
  },
  methods: {
    getDiscountedPrice(product) {
      if (!product) return 0;
      const price = Number(product.price || 0);
      const disc = Number(product.discountPercentage || 0);
      if (!price) return 0;
      return Math.ceil(price - price * (disc / 100));
    },
    checkout() {
      alert("Checkout not implemented yet.");
    },
  },
};
</script>
