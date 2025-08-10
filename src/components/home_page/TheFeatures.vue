<template>
  <div class="features">
    <v-container>
      <v-row>
        <v-col cols="4">
          <div class="parent d-flex justify-center align-center">
            <span>Free Shipping & Returns</span>
          </div>
        </v-col>
        <v-col cols="4">
          <div class="parent d-flex justify-center align-center second">
            <span>Lowest Price Guarantee</span>
          </div>
        </v-col>
        <v-col cols="4">
          <div class="parent d-flex justify-center align-center">
            <span>Longest Warranties Offer</span>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style lang="scss">
.features {
  .second {
    position: relative;
    &::before {
      content: "";
      position: absolute;
      background-color: black;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 70%;
    }
    &::after {
      content: "";
      position: absolute;
      background-color: black;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 70%;
    }
  }
}
</style>
