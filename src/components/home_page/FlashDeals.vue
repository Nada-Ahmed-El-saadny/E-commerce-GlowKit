<template>
  <!--color ___ bg-grey-lighten-4 -->
  <div class="flash-deals pb-8">
    <v-container class="bg-grey-lighten-4">
      <v-row justify="center" class="mt-8 mb-3">
        <v-col cols="12" class="text-center">
          <h2 class="section-title">Best Products</h2>
        </v-col>
      </v-row>

      <v-row justify="center" class="mb-4">
        <v-col cols="12" class="text-center">
          <div
            class="product-categories d-flex justify-center align-center"
            style="gap: 30px"
          >
            <span
              v-for="option in options"
              :key="option"
              @click="selected = option"
              :style="{
                cursor: 'pointer',
                color: selected === option ? '#AF6768' : '#000',
                fontWeight: '500',
                textDecoration: 'none',
              }"
            >
              {{ option }}
            </span>
          </div>
        </v-col>
      </v-row>

      <v-row class="pt-2">
        <v-col
          cols="12"
          sm="6"
          md="4"
          lg="3"
          v-for="item in products"
          :key="item.id"
        >
          <v-card class="pa-4 product-card" elevation="0">
            <div class="image-wrapper" @click="openDialog(item)">
              <img
                :src="
                  shownItem[item.title] ? shownItem[item.title] : item.thumbnail
                "
                class="product-img"
                alt=""
              />
              <div class="overlay">
                <span class="quick-view-text">Quick View</span>
              </div>
            </div>

            <v-card-text class="pl-0 pb-2" style="font-weight: bold">
              {{ item.title }}
              <!-- {{
                item.description.split(" ").length <= 10
                  ? item.description
                  : item.description.split(" ").slice(0, 9).join(" ") + "..."
              }} -->
            </v-card-text>
            <v-rating
              v-model="item.rating"
              half-increments
              readonly
              color="yellow-darken-2"
              size="x-small"
              density="cobact"
            ></v-rating>
            <v-card-title class="pl-0 pt-0">
              <del>${{ item.price }}</del> From
              <span class="text-red font-weight-bold">
                ${{
                  Math.ceil(
                    item.price - item.price * (item.discountPercentage / 100)
                  )
                }}
              </span>
            </v-card-title>
            <v-btn-toggle v-model="shownItem[item.title]">
              <v-btn
                v-for="(pic, i) in item.images"
                :value="pic"
                :key="i"
                size="x-small"
                ><img
                  :src="pic"
                  alt=""
                  width="50"
                  height="50"
                  style="
                    border-radius: 50%;
                    border: 1px solid rgb(211, 198, 198);
                  "
              /></v-btn>
            </v-btn-toggle>
            <div class="mt-5 mb-1">
              <v-btn
                class="shop-btn py-2 px-7"
                density="combact"
                style="text-transform: none"
                variant="outlined"
                @click="goToProduct(item)"
                >Choose Options</v-btn
              >
            </div>
          </v-card></v-col
        >
      </v-row>
      <!-- Add btn (show more) -->
      <v-row justify="center" class="mt-9">
        <v-col cols="auto">
          <router-link to="/all-products">
            <v-btn
              color="#AF6768"
              class="text-white px-7 py-4"
              density="combact"
            >
              Show More
            </v-btn>
          </router-link>
        </v-col>
      </v-row>
      <v-dialog v-model="dialog" max-width="800">
        <v-card>
          <v-row no-gutters>
            <!-- Left: Main Image + Thumbnails -->
            <v-col cols="12" md="5" class="pa-4">
              <v-img
                :src="selectedImage || selectedProduct?.thumbnail"
                height="300px"
                cover
                class="rounded"
              />

              <v-btn-toggle
                v-model="selectedImage"
                class="mt-4 d-flex justify-center"
                mandatory
              >
                <v-btn
                  v-for="(pic, i) in selectedProduct?.images"
                  :key="i"
                  :value="pic"
                  size="x-small"
                  style="padding: 0; border-radius: 50%"
                >
                  <img
                    :src="pic"
                    alt=""
                    width="50"
                    height="50"
                    style="
                      border-radius: 50%;
                      border: 1px solid rgb(211, 198, 198);
                      object-fit: cover;
                      margin-right: 10px;
                    "
                  />
                </v-btn>
              </v-btn-toggle>
            </v-col>

            <!-- Right: Product Info -->
            <v-col cols="12" md="7" class="pa-4">
              <v-card-title class="text-h6">{{
                selectedProduct?.title
              }}</v-card-title>
              <v-card-subtitle>{{ selectedProduct?.brand }}</v-card-subtitle>
              <v-card-text>
                <p>{{ selectedProduct?.description }}</p>

                <v-rating
                  v-model="selectedProduct.rating"
                  half-increments
                  readonly
                  color="yellow-darken-2"
                  size="small"
                />

                <div class="my-2">
                  <del>${{ selectedProduct?.price }}</del>
                  <strong class="text-red">
                    From ${{ discountedPrice(selectedProduct) }}</strong
                  >
                </div>

                <!-- Quantity -->
                <div class="my-3 d-flex align-center" style="gap: 15px">
                  <strong>Quantity:</strong>
                  <v-btn icon @click="quantity = Math.max(1, quantity - 1)">
                    <v-icon>mdi-minus</v-icon>
                  </v-btn>
                  <span>{{ quantity }}</span>
                  <v-btn icon @click="quantity++">
                    <v-icon>mdi-plus</v-icon>
                  </v-btn>
                </div>
              </v-card-text>

              <v-card-actions class="justify-end">
                <v-btn
                  variant="outlined"
                  color="grey"
                  class="text-capitalize px-6 py-3 mr-4"
                  density="combact"
                  @click="dialog = false"
                >
                  Close
                </v-btn>

                <v-btn
                  @click="handleAddToCart"
                  variant="flat"
                  :color="'#AF6768'"
                  class="text-white px-6 py-3 text-capitalize"
                  density="combact"
                >
                  Add To Cart
                </v-btn>
              </v-card-actions>
            </v-col>
          </v-row>
        </v-card>
      </v-dialog>
    </v-container>
  </div>
</template>

<style>
.product-card {
  max-width: 320px;
  margin: 0 auto;
  cursor: pointer;
}

.product-card img {
  height: auto;
  max-height: 200px;
  object-fit: contain;
}

.flash-deals {
  background-image: url(@/assets/images/85.jpg);
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  width: 100%;
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 0;
}

.flash-deals > .v-container {
  background-color: rgba(255, 255, 255, 0.85);
  padding: 30px;
  max-width: 1200px;
  width: 89%;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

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
  margin: 10px auto 0;
  border-radius: 2px;
}

.shop-btn {
  text-transform: none;
  font-weight: bold;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.shop-btn:hover {
  background-color: #af6768 !important;
  color: white !important;
}

.show-more-btn {
  font-weight: bold;
  font-size: 16px;
  text-transform: none;
}

.v-dialog .v-img.rounded {
  border-radius: 8px;
  object-fit: contain;
}
.rounded-circle {
  border-radius: 50%;
  object-fit: cover;
}

.image-wrapper {
  position: relative;
  cursor: pointer;
  overflow: hidden;
}

.product-img {
  width: 100%;
  max-height: 200px;
  object-fit: contain;
  display: block;
  transition: transform 0.3s ease;
}

.image-wrapper:hover .product-img {
  transform: scale(1.02);
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.35);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-wrapper:hover .overlay {
  opacity: 1;
}

.quick-view-text {
  color: #fff;
  font-weight: bold;
  font-size: 18px;
}
</style>

<script>
import { useCartStore } from "@/stores/cart";

export default {
  props: {
    products: {
      type: Array,
    },
  },
  data: () => ({
    shownItem: {},
    options: ["Face Powders", "Hair Care", "Lip Makeup", "Makeup Brushes"],
    selected: "Face Powders",
    dialog: false,
    selectedProduct: null,
    selectedImage: null,
    quantity: 1,
  }),
  setup() {
    const cartStore = useCartStore();
    return { cartStore };
  },
  methods: {
    openDialog(product) {
      this.selectedProduct = product;
      this.selectedImage = product.thumbnail;
      this.quantity = 1;
      this.dialog = true;
    },
    discountedPrice(product) {
      if (!product) return 0;
      return Math.ceil(
        product.price - product.price * (product.discountPercentage / 100)
      );
    },
    handleAddToCart() {
      if (this.selectedProduct && this.quantity > 0) {
        this.cartStore.addToCart(this.selectedProduct, this.quantity);
        this.dialog = false;
      }
    },
    goToProduct(item) {
      this.$router.push({ name: "ProductDetails", params: { id: item.id } });
    },
  },
};
</script>
