<template>
  <section class="spring-sale-section py-12">
    <v-container>
      <v-row align="center">
        <!-- Text Content -->
        <v-col cols="12" md="6" class="text-content">
          <h2 class="font-weight-bold mb-2" style="font-size: 50px">
            Spring Beauty Sale
          </h2>
          <h3 class="mb-4" style="font-size: 32px">
            Up to<span style="font-weight: bold; font-size: 40px">
              40% OFF</span
            >
          </h3>
          <p class="mb-6">
            Fresh formulas. Soft hues. Skin that glows like spring mornings
          </p>
          <v-btn
            color="#AF6768"
            class="text-white px-7 py-4 mb-5"
            density="combact"
          >
            shop now
          </v-btn>
          <p class="text-caption mt-4" style="opacity: 0.7">
            Limited edition. Plus, free beauty kit for orders $45 or more.
          </p>
        </v-col>

        <!-- Image -->
        <v-col cols="12" md="6" class="text-center">
          <v-img
            :src="require('@/assets/images/100.jpg')"
            alt="Spring Sale Image"
            max-width="400"
            max-height="400"
            class="rounded-lg mx-auto"
            cover
          />
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script>
export default {
  name: "SpringSaleSection",
};
</script>

<style scoped>
.spring-sale-section {
  background-color: #f0e2e2;
}

@media (max-width: 965px) {
  .text-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
}
</style>
