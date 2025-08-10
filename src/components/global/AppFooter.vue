<template>
  <div class="app-footer">
    <!-- Footer Section -->
    <v-footer absolute class="bg-white text-black pt-8" height="auto">
      <v-container>
        <v-row>
          <!-- Column 1: Contact Info -->
          <v-col cols="12" md="4">
            <img
              src="@/assets/images/logo-footer.png"
              alt="Logo"
              width="165"
              height="43"
            />
            <p>Damietta, Farskor</p>
            <p>Mon - Fri: 9am - 5pm</p>
            <p><strong>Contact:</strong></p>
            <p>Email: hello@glowkit.com</p>
            <p>Phone: +1 555 112 7756</p>
          </v-col>

          <!-- Column 2: Quick Links -->
          <v-col cols="12" md="4">
            <h4 class="mb-2">Quick Links:</h4>
            <ul class="pl-4">
              <li><a href="#">Home</a></li>
              <li><a href="#">Shop</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Returns & Shipping</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </v-col>

          <!-- Column 3: Social Icons -->
          <v-col cols="12" md="4">
            <h4 class="mb-2">Follow Us:</h4>
            <v-row>
              <v-col cols="auto" v-for="icon in socialIcons" :key="icon.icon">
                <v-btn icon :href="icon.link" target="_blank" color="black">
                  <v-icon>{{ icon.icon }}</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>

    <!-- Bottom Bar Outside Footer -->
    <div class="bg-pink text-center py-2">
      <span class="white--text">© 2025 GlowKit. All rights reserved.</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "FooterSection",
  data() {
    return {
      socialIcons: [
        { icon: "mdi-facebook", link: "#" },
        { icon: "mdi-instagram", link: "#" },
        { icon: "mdi-twitter", link: "#" },
      ],
    };
  },
};
</script>

<style scoped>
.bg-pink {
  background-color: #af6768 !important;
}
a {
  color: inherit;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>
