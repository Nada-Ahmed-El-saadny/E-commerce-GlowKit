import { defineStore } from "pinia";
import axios from "axios";

export const allProductsModule = defineStore("allProductsModule", {
  state: () => ({
    flashDeals: [],
  }),
  actions: {
    async getProducts() {
      await axios
        .get("https://dummyjson.com/products")
        .then((res) => {
          this.flashDeals = res.data.products;
        })
        .catch((err) => console.log(err));
    },
  },
});
