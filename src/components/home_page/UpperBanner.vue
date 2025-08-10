<template>
  <div class="banner">
    <div class="parent">
      <div class="overlay"></div>
      <v-container fluid>
        <v-row>
          <v-col cols="6">
            <div class="cont">
              <h3><span>Elegance</span> Begins Here</h3>
              <p class="hint">Discover the Best Deals on Makeup & Perfumes</p>

              <v-btn
                color="#AF6768"
                class="text-white px-7 py-4"
                density="combact"
                @click="goToShopSection"
              >
                shop now
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>
<script>
export default {
  methods: {
    goToShopSection() {
      if (this.$route.path !== "/") {
        this.$router.push({ path: "/", query: { section: "flash" } });
      } else {
        const el = document.getElementById("flash");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
  },
};
</script>

<style lang="scss">
.banner {
  .parent {
    position: relative;
    background-image: url(../../assets/images/58.jpg);
    background-size: cover;
    background-position: center;
    height: 600px;
    overflow: hidden;
    display: flex;
    align-items: center;
    padding-top: 20px;

    .overlay {
      position: absolute;
      inset: 0;

      z-index: 1;
    }

    v-container {
      position: relative;
      z-index: 2;
    }

    @media (min-width: 768px) {
      align-items: flex-start;
    }
  }

  .cont {
    padding: 40px 0 0 80px;
    position: relative;
    z-index: 2;

    h3 {
      font-size: 50px;
      font-weight: 900;
      color: white;

      span {
        color: #af6768;
      }

      @media (max-width: 768px) {
        font-size: 42px;
      }

      @media (max-width: 480px) {
        font-size: 36px;
      }
    }

    .hint {
      margin: 20px 0 40px;
      font-size: 19px;
      color: #444;

      @media (max-width: 768px) {
        font-size: 17px;
      }

      @media (max-width: 480px) {
        font-size: 15px;
      }
    }
  }
}
</style>
