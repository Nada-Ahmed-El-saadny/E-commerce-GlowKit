// src/stores/cart.js
import { defineStore } from "pinia";
import { db } from "@/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useAuthStore } from "./authStore";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [], // always array of { product: {...}, quantity }
  }),

  getters: {
    cartTotal: (state) => {
      return state.items.reduce((total, item) => {
        const price = item.product?.price || 0;
        const discount = item.product?.discountPercentage || 0;
        const discountedPrice = price - price * (discount / 100);
        return total + discountedPrice * (item.quantity || 0);
      }, 0);
    },
  },

  actions: {
    _normalizeProduct(product) {
      if (!product) return null;
      const {
        id,
        title,
        price,
        images = [],
        discountPercentage = 0,
        thumbnail,
        brand,
      } = product;
      return { id, title, price, images, discountPercentage, thumbnail, brand };
    },

    _getUid() {
      const authStore = useAuthStore();
      return authStore.user?.uid || null;
    },

    async saveCartToFirestore(userId) {
      try {
        const cartRef = doc(db, "carts", userId);
        await setDoc(cartRef, { items: this.items });
        console.log("Cart saved to Firestore ✅", this.items);
      } catch (err) {
        console.error("saveCartToFirestore error:", err);
      }
    },

    async loadCartFromFirestore(userId) {
      try {
        const cartRef = doc(db, "carts", userId);
        const snap = await getDoc(cartRef);

        if (snap.exists()) {
          const data = snap.data();
          // handle old formats
          this.items = (data.items || []).map((it) => {
            if (it.product && typeof it.quantity === "number") return it;
            const { quantity, ...rest } = it;
            if (quantity !== undefined) return { product: rest, quantity };
            return { product: it, quantity: 1 };
          });
          console.log("Cart loaded from Firestore ✅", this.items);
        } else {
          this.items = [];
        }
      } catch (err) {
        console.error("loadCartFromFirestore error:", err);
      }
    },

    async addToCart(product, quantity = 1) {
      const p = this._normalizeProduct(product);
      if (!p) return;

      const existing = this.items.find(
        (it) => (it.product?.id ?? it.id) === p.id
      );

      if (existing) {
        existing.quantity = (existing.quantity || 0) + quantity;
      } else {
        this.items.push({ product: p, quantity });
      }

      const uid = this._getUid();
      if (uid) await this.saveCartToFirestore(uid);
    },

    async updateQuantity(productId, newQuantity) {
      const item = this.items.find(
        (it) => (it.product?.id ?? it.id) === productId
      );
      if (item && newQuantity > 0) {
        item.quantity = newQuantity;
        const uid = this._getUid();
        if (uid) await this.saveCartToFirestore(uid);
      }
    },

    async removeFromCart(productId) {
      this.items = this.items.filter(
        (it) => (it.product?.id ?? it.id) !== productId
      );

      const uid = this._getUid();
      if (uid) await this.saveCartToFirestore(uid);
    },

    async clearCart() {
      this.items = [];

      const uid = this._getUid();
      if (uid) await this.saveCartToFirestore(uid);
    },

    async handleAuthChange(user) {
      if (user && user.uid) {
        await this.loadCartFromFirestore(user.uid);
      } else {
        this.items = []; // clear on logout
      }
    },
  },
});

// // src/stores/cart.js
// import { defineStore } from "pinia";
// import { db } from "@/firebase";
// import { doc, getDoc, setDoc } from "firebase/firestore";
// import { useAuthStore } from "@/stores/authStore";

// /**
//  * Cart store — Firestore-only
//  * items: [{ product: { id,title,price,images,discountPercentage,... }, quantity }]
//  */

// export const useCartStore = defineStore("cart", {
//   state: () => ({
//     items: [],
//     saving: false,
//   }),

//   actions: {
//     _normalizeProduct(product) {
//       if (!product) return null;
//       const {
//         id,
//         title,
//         price,
//         images = [],
//         discountPercentage = 0,
//         thumbnail,
//         brand,
//       } = product;
//       return { id, title, price, images, discountPercentage, thumbnail, brand };
//     },

//     _getUid() {
//       const authStore = useAuthStore();
//       return authStore?.user?.uid ?? null;
//     },

//     async addToCart(product, quantity = 1) {
//       const p = this._normalizeProduct(product);
//       if (!p) {
//         console.warn("addToCart: invalid product");
//         return;
//       }

//       const existing = this.items.find((it) => it.product.id === p.id);
//       if (existing) existing.quantity += quantity;
//       else this.items.push({ product: p, quantity });

//       const uid = this._getUid();
//       if (uid) {
//         await this.saveCartToFirestore(uid);
//       }
//     },

//     async removeFromCart(productId) {
//       this.items = this.items.filter((it) => it.product.id !== productId);
//       const uid = this._getUid();
//       if (uid) await this.saveCartToFirestore(uid);
//     },

//     clearCart() {
//       this.items = [];
//     },

//     async loadCartFromFirestore(userId) {
//       if (!userId || typeof userId !== "string") {
//         console.warn("loadCartFromFirestore: invalid userId");
//         this.items = [];
//         return;
//       }
//       try {
//         const cartRef = doc(db, "carts", userId);
//         const snap = await getDoc(cartRef);
//         if (snap.exists()) {
//           const data = snap.data();
//           this.items = (data.items || []).map((it) => {
//             if (it.product && typeof it.quantity === "number") return it;
//             const { quantity, ...rest } = it;
//             if (quantity !== undefined) return { product: rest, quantity };
//             return { product: it, quantity: 1 };
//           });
//         } else {
//           this.items = [];
//         }
//       } catch (err) {
//         console.error("loadCartFromFirestore error:", err);
//         this.items = [];
//       }
//     },

//     async saveCartToFirestore(userId) {
//       if (!userId || typeof userId !== "string") {
//         console.warn("saveCartToFirestore: invalid userId");
//         return;
//       }
//       this.saving = true;
//       try {
//         const cartRef = doc(db, "carts", userId);
//         await setDoc(cartRef, { items: this.items }, { merge: true });
//       } catch (err) {
//         console.error("saveCartToFirestore error:", err);
//       } finally {
//         this.saving = false;
//       }
//     },
//   },
// });

// // src/stores/cart.js
// import { defineStore } from "pinia";
// import { db } from "@/firebase";
// import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
// import { useAuthStore } from "@/stores/authStore";

// /**
//  * Cart store:
//  * - يخزن محلياً باستخدام pinia persist
//  * - لو المستخدم متسجّل، يخزن أيضاً في Firestore في المستند carts/{uid}
//  * - عند تسجيل الدخول، يقوم بالـ merge بين local و remote
//  */

// export const useCartStore = defineStore("cart", {
//   state: () => ({
//     items: [], // [{ product, quantity }]
//     saving: false,
//   }),

//   actions: {
//     // ========= عمليات الكارت =========
//     async addToCart(product, quantity) {
//       const existing = this.items.find((i) => i.product.id === product.id);
//       if (existing) existing.quantity += quantity;
//       else this.items.push({ product, quantity });

//       await this.saveCartIfNeeded();
//     },

//     removeFromCart(productId) {
//       this.items = this.items.filter((i) => i.product.id !== productId);
//       this.saveCartIfNeeded();
//     },

//     clearCart() {
//       this.items = [];
//       this.saveCartIfNeeded();
//     },

//     setItems(items) {
//       this.items = items;
//     },

//     // ========= Firestore helpers =========
//     async saveCartIfNeeded() {
//       // استدعي الـ authStore هُنا وتأكد من الاستخدام (حتى لا يسبب ESLint error)
//       const authStore = useAuthStore();
//       if (authStore && authStore.user && authStore.user.uid) {
//         await this.saveCartToFirestore(authStore.user.uid);
//       } else {
//         // زائر: Pinia persist سيخزن تلقائياً في localStorage، لا حاجة لعمل شيء إضافي
//       }
//     },

//     async saveCartToFirestore(uid) {
//       if (!uid) return;
//       this.saving = true;
//       try {
//         const cartRef = doc(db, "carts", uid);
//         await setDoc(
//           cartRef,
//           {
//             items: this.items,
//             updatedAt: serverTimestamp(),
//           },
//           { merge: true }
//         );
//       } catch (err) {
//         console.error("Error saving cart to Firestore:", err);
//       } finally {
//         this.saving = false;
//       }
//     },

//     async loadCartFromFirestore(uid) {
//       if (!uid) return [];
//       try {
//         const cartRef = doc(db, "carts", uid);
//         const snap = await getDoc(cartRef);
//         if (snap.exists()) {
//           const data = snap.data();
//           return data.items || [];
//         } else {
//           return [];
//         }
//       } catch (err) {
//         console.error("Error loading cart from Firestore:", err);
//         return [];
//       }
//     },

//     mergeItems(localItems, remoteItems) {
//       const map = new Map();
//       const pushItem = (it) => {
//         const id = it.product.id;
//         if (map.has(id)) map.get(id).quantity += it.quantity;
//         else map.set(id, { product: it.product, quantity: it.quantity });
//       };
//       (localItems || []).forEach(pushItem);
//       (remoteItems || []).forEach(pushItem);
//       return Array.from(map.values());
//     },

//     /**
//      * يُنادى عند تغيّر حالة الـ auth (عند onAuthStateChanged في main.js)
//      * firebaseUser: كائن plain user اللي مررناه من main (يحتوي uid)
//      */
//     async handleAuthChange(firebaseUser) {
//       if (firebaseUser && firebaseUser.uid) {
//         const localItems = this.items || [];
//         const remoteItems = await this.loadCartFromFirestore(firebaseUser.uid);

//         const merged = this.mergeItems(localItems, remoteItems);

//         this.items = merged;

//         // خزن النسخة المدموجة في Firestore
//         await this.saveCartToFirestore(firebaseUser.uid);
//       } else {
//         // logout: نترك الكارت الموجود محلياَ (persist يحفظه)
//         // إذا حابة تفضي الكارت عند logout: this.items = [];
//       }
//     },
//   },

//   persist: {
//     enabled: true,
//     strategies: [
//       {
//         key: "cart",
//         storage: localStorage,
//       },
//     ],
//   },
// });

// // src/store/cart.js
// import { defineStore } from "pinia";

// export const useCartStore = defineStore("cart", {
//   state: () => ({
//     items: [],
//   }),

//   actions: {
//     addToCart(product, quantity) {
//       const existingItem = this.items.find(
//         (item) => item.product.id === product.id
//       );
//       if (existingItem) {
//         existingItem.quantity += quantity;
//       } else {
//         this.items.push({ product, quantity });
//       }
//     },

//     removeFromCart(productId) {
//       this.items = this.items.filter((item) => item.product.id !== productId);
//     },

//     clearCart() {
//       this.items = [];
//     },
//   },

//   // ✅ دي اللي هتخلي البيانات تتحفظ تلقائيًا في localStorage
//   persist: true,
// });
