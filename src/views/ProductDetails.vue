<template>
  <v-container class="py-10">
    <v-row v-if="product">
      <v-col cols="12" md="6">
        <v-img
          :src="selectedImage || product.thumbnail"
          height="400px"
          contain
        ></v-img>

        <div class="d-flex justify-center mt-4" style="gap: 20px">
          <v-btn-toggle v-model="selectedImage" mandatory>
            <v-btn
              v-for="(img, i) in product.images"
              :key="i"
              :value="img"
              size="x-small"
              style="padding: 0; border-radius: 50%; margin-right: 10px"
            >
              <img
                :src="img"
                alt=""
                width="50"
                height="50"
                style="border-radius: 50%; border: 1px solid #ccc"
              />
            </v-btn>
          </v-btn-toggle>
        </div>
      </v-col>

      <v-col cols="12" md="6" class="px-10">
        <h1>{{ product.title }}</h1>
        <p class="my-4">{{ product.description }}</p>
        <v-rating
          v-model="product.rating"
          half-increments
          readonly
          color="yellow darken-2"
          size="small"
        />

        <h3 class="my-3">
          <del>${{ product.price }}</del>
          <span class="text-red" style="margin-left: 10px"
            >From ${{ discountedPrice(product) }}</span
          >
        </h3>

        <div
          class="d-flex align-center mt-5"
          style="gap: 10px; margin-bottom: 20px"
        >
          <strong>Quantity:</strong>
          <v-btn icon @click="quantity = Math.max(1, quantity - 1)"
            ><v-icon>mdi-minus</v-icon></v-btn
          >
          <span>{{ quantity }}</span>
          <v-btn icon @click="quantity++"><v-icon>mdi-plus</v-icon></v-btn>
        </div>

        <v-btn color="#AF6768" class="mt-5" @click="addToCart"
          >Add to Cart</v-btn
        >
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col cols="12" class="text-center">
        <v-progress-circular indeterminate color="red"></v-progress-circular>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { useRoute } from "vue-router";
import { computed, ref, watch } from "vue";
import { allProductsModule } from "@/stores/allProducts";
import { useCartStore } from "@/stores/cart";

export default {
  setup() {
    const route = useRoute();
    const store = allProductsModule();
    const cartStore = useCartStore();

    const productId = Number(route.params.id);
    const quantity = ref(1);
    const selectedImage = ref(null);

    if (store.flashDeals.length === 0) {
      store.getProducts();
    }

    const product = computed(() =>
      store.flashDeals.find((p) => p.id === productId)
    );

    watch(product, (newVal) => {
      if (newVal && newVal.images && newVal.images.length > 0) {
        selectedImage.value = newVal.images[0];
      }
    });

    const discountedPrice = (product) => {
      if (!product) return 0;
      return Math.ceil(
        product.price - product.price * (product.discountPercentage / 100)
      );
    };

    const addToCart = () => {
      if (product.value) {
        cartStore.addToCart(product.value, quantity.value);
        alert(`Added ${product.value.title} (x${quantity.value}) to cart!`);
      }
    };

    return {
      product,
      quantity,
      selectedImage,
      discountedPrice,
      addToCart,
    };
  },
};
</script>
