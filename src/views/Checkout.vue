<template>
  <v-container class="py-10">
    <v-row justify="center" class="mt-8">
      <v-col cols="12" class="text-center">
        <h2 class="section-title">Checkout</h2>
      </v-col>
    </v-row>
    <v-row justify="center">
      <v-col cols="12" class="text-center">
        <p
          class="mb-6 text-grey-darken-1"
          style="max-width: 600px; margin: auto"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit quibusdam
          blanditiis laboriosam consequuntur quos saepe.
        </p>
      </v-col>
    </v-row>

    <v-row v-if="cartItems.length" dense>
      <v-col
        v-for="(item, index) in cartItems"
        :key="index"
        cols="12"
        md="6"
        lg="4"
      >
        <v-card class="pa-6 rounded-lg">
          <v-img
            :src="item.product.images[0]"
            height="190"
            class="mb-3 rounded"
            contain
          ></v-img>

          <div class="font-weight-medium mb-1">
            {{ item.product.title }}
          </div>

          <div class="text-caption grey--text mb-2 mt-2">
            Unit Price: {{ getDiscountedPrice(item.product) }} EGP
          </div>

          <div class="d-flex align-center mb-5 mt-3">
            <span class="text-body-2 mr-2">Quantity:</span>
            <v-btn icon size="x-small" @click="decreaseQuantity(index)">
              <v-icon>mdi-minus</v-icon>
            </v-btn>
            <span class="mx-2">{{ item.quantity }}</span>
            <v-btn icon size="x-small" @click="increaseQuantity(index)">
              <v-icon>mdi-plus</v-icon>
            </v-btn>
          </div>

          <div class="font-weight-bold mb-2">
            Total: {{ getDiscountedPrice(item.product) * item.quantity }} EGP
          </div>

          <v-btn
            class="mt-3 mb-3"
            size="small"
            color="red"
            variant="outlined"
            @click="removeItem(item.product.id)"
          >
            Remove
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <!-- Empty Cart -->
    <div v-else class="text-center grey--text mt-8">Your cart is empty.</div>

    <!-- Total & Confirm -->
    <div v-if="cartItems.length" class="mt-8">
      <v-divider class="mb-4" />
      <div
        class="d-flex justify-start text-h6 font-weight-bold"
        style="gap: 5px"
      >
        <span>Total:</span>
        <span>{{ totalPrice }} EGP</span>
      </div>

      <v-row justify="center">
        <v-btn
          color="#AF6768"
          class="text-white mt-7"
          size="large"
          @click="confirmOrder"
        >
          Confirm Order
        </v-btn>
      </v-row>
    </div>
  </v-container>
</template>

<script>
import { useCartStore } from "@/stores/cart";

export default {
  name: "CheckoutPage",
  data() {
    return {
      cartStore: useCartStore(),
    };
  },
  computed: {
    cartItems() {
      return this.cartStore.items;
    },
    totalPrice() {
      return this.cartItems.reduce((sum, item) => {
        const price = this.getDiscountedPrice(item.product);
        return sum + price * item.quantity;
      }, 0);
    },
  },
  methods: {
    getDiscountedPrice(product) {
      if (!product.discountPercentage) return Math.ceil(product.price);
      return Math.ceil(
        product.price - product.price * (product.discountPercentage / 100)
      );
    },
    increaseQuantity(index) {
      const item = this.cartItems[index];
      this.cartStore.updateQuantity(item.product.id, item.quantity + 1);
    },

    decreaseQuantity(index) {
      const item = this.cartItems[index];
      if (item.quantity > 1) {
        this.cartStore.updateQuantity(item.product.id, item.quantity - 1);
      }
    },

    removeItem(productId) {
      this.cartStore.removeFromCart(productId);
    },
    confirmOrder() {
      alert("Order confirmed!");
      this.cartStore.clearCart();
      this.$router.push("/");
    },
  },
};
</script>
<style>
.section-title {
  font-size: 32px;
  font-weight: bold;
  position: relative;
  display: inline-block;
}

.section-title::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  background-color: #af6768;
  margin: 6px auto 0;
  border-radius: 2px;
}
</style>
