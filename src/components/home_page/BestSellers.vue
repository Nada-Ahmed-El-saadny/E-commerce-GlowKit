<template>
  <div class="best-sellers-section py-16">
    <v-container class="px-0">
      <v-row align="center" no-gutters>
        <!-- Left Text -->
        <v-col cols="12" md="4" class="pl-md-4">
          <div class="text-section px-4">
            <h2 class="text-3xl font-semibold mb-4">NEW<br />ARRIVALS</h2>
            <p class="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              lobortis pretium ipsum vitae luctus.
            </p>
          </div>
        </v-col>

        <!-- Swiper -->
        <v-col cols="12" md="8" class="pr-md-4">
          <Swiper
            :modules="[Autoplay]"
            :loop="true"
            :space-between="24"
            :autoplay="{ delay: 2000, disableOnInteraction: false }"
            :breakpoints="{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 1.3 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }"
            class="custom-swiper"
          >
            <SwiperSlide v-for="(product, index) in products" :key="index">
              <div class="product-card">
                <div class="image-container">
                  <img
                    :src="product.image"
                    alt="Product"
                    class="product-image"
                  />
                </div>
                <div class="product-info">
                  <div class="product-name">{{ product.name }}</div>
                  <div class="product-price">${{ product.price }}</div>
                  <v-btn
                    color="#AF6768"
                    class="text-white px-5 py-2 mt-3 mb-6 d-block mx-auto"
                    style="width: 90px"
                    density="combact"
                  >
                    Shop now
                  </v-btn>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

import img51 from "@/assets/images/101.jpg";
import img52 from "@/assets/images/102.jpg";
import img53 from "@/assets/images/105.jpg";
import img54 from "@/assets/images/104.jpg";

const products = [
  { name: "BNB Cherry Lip Velvet ", price: 120, image: img51 },
  { name: "Milani Blush – Bella Rosa", price: 120, image: img52 },
  { name: "Lancôme L’Absolu Rouge", price: 120, image: img53 },
  { name: "Kylie Lip Kit – Lip Liner", price: 120, image: img54 },
];
</script>

<style scoped>
.best-sellers-section {
  background-color: #f8f8f8;
}

.custom-swiper {
  width: 100%;
  padding: 0 12px;
}

.product-card {
  position: relative;
  height: auto;
  margin: 0 8px;
  overflow: hidden;
  background: #f8f8f8;
  transition: all 0.3s ease;
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.image-container {
  width: 100%;
  height: 280px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
  overflow: hidden;
}

.product-image {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
}

.product-info {
  text-align: center;
  height: calc(100% - 280px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.product-name {
  font-weight: 500;
  font-size: 16px;
  margin-right: 15px;
  margin-left: 15px;
  margin-top: 15px;

  white-space: nowrap;
  min-height: 42px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-price {
  font-weight: bold;

  font-size: 16px;
}

.text-section h2 {
  font-size: 40px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 1px;
  color: #111827;
}

.text-section p {
  font-size: 16px;
  color: #4b5563; /* tailwind gray-600 */
  line-height: 1.6;
}

@media (max-width: 768px) {
  .text-section {
    text-align: center;
    margin-bottom: 35px;
    padding: 0 16px;
  }

  .text-section h2 {
    font-size: 35px;
    line-height: 1.3;
  }

  .text-section p {
    font-size: 14px;
    max-width: 500px;
  }

  .custom-swiper {
    padding: 0 16px;
  }

  .product-card {
    height: auto;
    margin: 0 6px;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }

  .image-container {
    height: 240px;
  }

  .product-info {
    height: calc(100% - 240px);
  }
}

@media (max-width: 1024px) {
  .product-card {
    display: block;
    margin-left: auto;
    margin-right: auto;
  }
  .text-section {
    text-align: center;
    margin-bottom: 35px;
    padding: 0 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .text-section p {
    max-width: 500px;
  }
}

@media (max-width: 480px) {
  .product-card {
    height: auto;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }

  .image-container {
    height: 200px;
  }

  .product-info {
    height: calc(100% - 200px);
  }
}
</style>
