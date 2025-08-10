<template>
  <v-container fluid class="login-page pa-0">
    <v-row no-gutters class="full-height">
      <v-col
        cols="12"
        md="6"
        class="form-side d-flex align-center justify-center px-5"
      >
        <div class="form-box text-center">
          <v-row justify="center">
            <v-col cols="12" class="text-center">
              <h2 class="section-title">Sign in</h2>
            </v-col>
          </v-row>
          <v-row justify="center">
            <v-col cols="12" class="text-center">
              <p
                class="mb-6 text-grey-darken-1"
                style="max-width: 600px; margin: auto"
              >
                Access your account now.
              </p>
            </v-col>
          </v-row>

          <!-- Email + Password -->
          <v-text-field
            v-model="email"
            label="Email Address"
            outlined
            dense
            class="mb-4"
          ></v-text-field>
          <v-text-field
            v-model="password"
            label="Password"
            type="password"
            outlined
            dense
            class="mb-4"
          ></v-text-field>

          <!-- Error Message -->
          <v-alert v-if="error" type="error" dense class="mb-4">
            {{ error }}
          </v-alert>

          <!-- Login Button -->
          <v-btn
            color="#AF6768"
            class="white--text mb-4"
            block
            @click="login"
            :loading="loading"
          >
            Login
          </v-btn>

          <!-- Divider -->
          <div
            class="my-4 d-flex align-center justify-center text-nowrap"
            style="width: 100%"
          >
            <v-divider class="flex-grow-1 mr-2"></v-divider>
            <span class="text-grey" style="white-space: nowrap"
              >or sign in with</span
            >
            <v-divider class="flex-grow-1 ml-2"></v-divider>
          </div>

          <!-- Social Login Buttons -->
          <v-row dense>
            <!-- Google Button -->
            <v-col cols="6">
              <v-btn
                class="social-btn"
                block
                @click="signInWithGoogle"
                :loading="googleLoading"
              >
                <v-icon size="20" color="#DB4437" class="mr-3"
                  >mdi-google</v-icon
                >
                Google
              </v-btn>
            </v-col>

            <!-- Facebook Button -->
            <v-col cols="6">
              <v-btn
                class="social-btn"
                block
                @click="signInWithFacebook"
                :loading="facebookLoading"
              >
                <v-icon size="20" color="#1877F2" class="mr-3"
                  >mdi-facebook</v-icon
                >
                Facebook
              </v-btn>
            </v-col>
          </v-row>

          <!-- Register Link -->
          <div class="mt-6 text-grey">
            Don't have an account?
            <router-link to="/register" class="register-link"
              >Register</router-link
            >
          </div>
        </div>
      </v-col>

      <!-- Right Side (Image) -->
      <v-col md="6" class="image-side hidden-sm-and-down"></v-col>
    </v-row>
  </v-container>
</template>

<script>
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider, facebookProvider } from "@/firebase";
import { useAuthStore } from "@/stores/authStore";

export default {
  name: "LoginPage",
  data() {
    return {
      email: "",
      password: "",
      error: "",
      loading: false,
      googleLoading: false,
      facebookLoading: false,
    };
  },
  methods: {
    async login() {
      if (!this.email || !this.password) {
        this.error = "Please fill all fields";
        return;
      }

      this.loading = true;
      this.error = "";

      try {
        await signInWithEmailAndPassword(auth, this.email, this.password);
        this.$router.push("/");
      } catch (err) {
        this.error = this.getErrorMessage(err.code);
      } finally {
        this.loading = false;
      }
    },
    async signInWithGoogle() {
      this.googleLoading = true;
      this.error = "";
      const authStore = useAuthStore();

      try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;

        // حوّلي الـ Firebase user لكائن بسيط قبل التخزين
        const plainUser = {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        };

        authStore.setUser(plainUser); // خزني plain object في الـ store
        this.$router.push("/");
      } catch (err) {
        this.error = this.getErrorMessage(err.code);
      } finally {
        this.googleLoading = false;
      }
    },
    async signInWithFacebook() {
      this.facebookLoading = true;
      this.error = "";
      const authStore = useAuthStore();

      try {
        const result = await signInWithPopup(auth, facebookProvider);
        const user = result.user;

        const plainUser = {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        };

        authStore.setUser(plainUser);
        this.$router.push("/");
      } catch (err) {
        this.error = this.getErrorMessage(err.code);
      } finally {
        this.facebookLoading = false;
      }
    },
    getErrorMessage(errorCode) {
      switch (errorCode) {
        case "auth/user-not-found":
          return "User not found.";
        case "auth/wrong-password":
          return "Wrong password.";
        case "auth/invalid-email":
          return "Invalid email address.";
        case "auth/popup-closed-by-user":
          return "Popup closed before completing login.";
        default:
          return "An error occurred. Please try again.";
      }
    },
  },
};
</script>

<style scoped>
.login-page {
  height: 100vh;
}

.full-height {
  height: 100vh;
}

.form-side {
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
}

.form-box {
  max-width: 400px;
  width: 100%;
}

.image-side {
  background: url("@/assets/images/123.jpg") no-repeat center center;
  background-size: cover;
  height: 100vh;
}

.register-link {
  color: #af6768;
  font-weight: bold;
  text-decoration: none;
  margin-left: 4px;
}
.register-link:hover {
  text-decoration: underline;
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
  margin: 6px auto 0;
  border-radius: 2px;
}

.social-btn {
  background-color: #fcfbfb !important;
  border: 1px solid #272626 !important;
  color: #000 !important;
  text-transform: none !important;
  font-weight: 500;
}
</style>
