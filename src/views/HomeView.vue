<template>
  <div class="home">
    <section id="banner">
      <UpperBanner />
    </section>

    <section id="offers">
      <TopOffers />
    </section>

    <section id="flash">
      <FlashDeals :products="flashDeals" />
    </section>

    <section id="best">
      <BestSellers />
    </section>

    <section id="spring">
      <SpringSale />
    </section>
  </div>
</template>

<script>
import UpperBanner from "@/components/home_page/UpperBanner";
import TopOffers from "@/components/home_page/TopOffers";
import FlashDeals from "@/components/home_page/FlashDeals";
import BestSellers from "@/components/home_page/BestSellers";
import SpringSale from "@/components/home_page/SpringSale";
import { productsModule } from "@/stores/products";
import { mapActions, mapState } from "pinia";
export default {
  name: "HomeView",
  components: {
    UpperBanner,
    TopOffers,
    FlashDeals,
    BestSellers,
    SpringSale,
  },
  computed: {
    ...mapState(productsModule, ["flashDeals"]),
  },
  methods: {
    ...mapActions(productsModule, ["getProducts"]),
  },
  mounted() {
    this.getProducts();

    if (this.$route.query.section) {
      setTimeout(() => {
        const el = document.getElementById(this.$route.query.section);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 500);
    }
  },
};
</script>

<!-- <template>
  <div class="home">
    <UpperBanner />
    <TopOffers />
    <FlashDeals :products="flashDeals" />
    <BestSellers />
    <SpringSale />
  </div>
</template>

<script>
import UpperBanner from "@/components/home_page/UpperBanner";
import TopOffers from "@/components/home_page/TopOffers";
import FlashDeals from "@/components/home_page/FlashDeals";
import BestSellers from "@/components/home_page/BestSellers";
import SpringSale from "@/components/home_page/SpringSale";
import { productsModule } from "@/stores/products";
import { mapActions, mapState } from "pinia";

export default {
  name: "HomeView",
  components: {
    UpperBanner,
    TopOffers,
    FlashDeals,
    BestSellers,
    SpringSale,
  },
  computed: {
    ...mapState(productsModule, ["flashDeals"]),
  },
  methods: {
    ...mapActions(productsModule, ["getProducts"]),
  },
};
</script> -->
