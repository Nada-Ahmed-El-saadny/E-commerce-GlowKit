<template>
  <div class="flash-deals">
    <v-container>
      <v-row justify="center" class="mt-8 mb-4">
        <v-col cols="12" class="text-center">
          <h2 class="section-title">Best Products</h2>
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
            <img
              :src="
                shownItem[item.title] ? shownItem[item.title] : item.thumbnail
              "
              class="w-100"
              alt=""
            />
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
    </v-container>
  </div>
</template>

<style>
.product-card {
  max-width: 320px;
  margin: 0 auto;
}

.product-card img {
  height: auto;
  max-height: 200px;
  object-fit: contain;
}

.flash-deals {
  background-color: #ead4d7;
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
  background-color: #974754;
  margin: 10px auto 0;
  border-radius: 2px;
}

.shop-btn {
  text-transform: none;
  font-weight: bold;
  font-size: 14px;

  &:hover {
    background-color: darken(#c5828b, 10%);
  }
}

.show-more-btn {
  font-weight: bold;
  font-size: 16px;
  padding: 10px 20px;
  border-radius: 30px;
  text-transform: none;
}
</style>

<script>
import { onMounted, reactive } from "vue";
import { storeToRefs } from "pinia";
import { allProductsModule } from "@/stores/allProducts";
import { useRouter } from "vue-router";

export default {
  setup() {
    const store = allProductsModule();
    const { flashDeals } = storeToRefs(store);

    const shownItem = reactive({});

    onMounted(() => {
      if (flashDeals.value.length === 0) {
        store.getProducts();
      }
    });

    const getDiscounted = (item) => {
      return Math.ceil(
        item.price - item.price * (item.discountPercentage / 100)
      );
    };

    // أضفت الفانكشن هنا:
    const goToProduct = (item) => {
      router.push({ name: "ProductDetails", params: { id: item.id } });
    };

    const router = useRouter();

    return {
      products: flashDeals,
      shownItem,
      getDiscounted,
      goToProduct,
    };
  },
};
</script>
