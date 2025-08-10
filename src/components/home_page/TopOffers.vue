<template>
  <div class="top-offers pt-15 pb-15">
    <v-container>
      <v-row>
        <v-col
          v-for="offer in offers"
          :key="offer.id"
          cols="12"
          sm="6"
          md="4"
          class="py-2"
        >
          <v-hover v-slot="{ isHovering, props }">
            <div
              class="parent responsive-img"
              v-bind="props"
              style="overflow: hidden; border-radius: 7px"
            >
              <img
                :src="require(`@/assets/images/${offer.image}.jpg`)"
                :style="`width: 100%; height: 100%; cursor: pointer; transition: 0.7s all ease-in-out; transform: scale(${
                  isHovering ? 1.05 : 1
                });`"
                alt=""
              />
            </div>
          </v-hover>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      offers: [
        { id: 1, image: "10" },
        { id: 2, image: "20" },
        { id: 3, image: "30" },
      ],
    };
  },
};
</script>

<style scoped>
.responsive-img {
  height: 420px;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 1200px) {
  .responsive-img {
    height: 350px;
  }
}

@media (max-width: 960px) {
  .responsive-img {
    height: 320px;
    width: 80%;
  }
}

@media (max-width: 600px) {
  .responsive-img {
    height: 300px;
    width: 68%;
  }
}
</style>
