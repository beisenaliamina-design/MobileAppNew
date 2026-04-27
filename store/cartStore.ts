import { Alert } from "react-native";
import { create } from "zustand";

export interface CartCustomization {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
  customizations: CartCustomization[];
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, customizations: CartCustomization[]) => void;
  increaseQty: (id: string, customizations: CartCustomization[]) => void;
  decreaseQty: (id: string, customizations: CartCustomization[]) => void;
  clearCart: () => void;
  checkout: () => Promise<boolean>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const areCustomizationsEqual = (
  a: CartCustomization[],
  b: CartCustomization[]
): boolean => {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort((x, y) => x.id.localeCompare(y.id));
  const sortedB = [...b].sort((x, y) => x.id.localeCompare(y.id));
  return sortedA.every((item, idx) => item.id === sortedB[idx].id);
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (item: CartItem) => {
    const existingIndex = get().items.findIndex(
      (i) =>
        i.id === item.id &&
        areCustomizationsEqual(i.customizations, item.customizations)
    );
    
    if (existingIndex !== -1) {
      const newItems = [...get().items];
      newItems[existingIndex].quantity += 1;
      set({ items: newItems });
    } else {
      set({ items: [...get().items, { ...item, quantity: 1 }] });
    }
  },

  removeItem: (id: string, customizations: CartCustomization[]) => {
    set({
      items: get().items.filter(
        (i) =>
          !(i.id === id && areCustomizationsEqual(i.customizations, customizations))
      ),
    });
  },

  increaseQty: (id: string, customizations: CartCustomization[]) => {
    set({
      items: get().items.map((i) =>
        i.id === id && areCustomizationsEqual(i.customizations, customizations)
          ? { ...i, quantity: i.quantity + 1 }
          : i
      ),
    });
  },

  decreaseQty: (id: string, customizations: CartCustomization[]) => {
    const item = get().items.find(
      (i) =>
        i.id === id && areCustomizationsEqual(i.customizations, customizations)
    );
    
    if (item && item.quantity === 1) {
      get().removeItem(id, customizations);
    } else {
      set({
        items: get().items.map((i) =>
          i.id === id && areCustomizationsEqual(i.customizations, customizations)
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      });
    }
  },

  clearCart: () => set({ items: [] }),

  checkout: async () => {
    const items = get().items;
    const totalPrice = get().getTotalPrice();
    
    if (items.length === 0) {
      Alert.alert("Cart Empty", "Please add items to your cart first");
      return false;
    }
    
    Alert.alert(
      "Order Placed! 🎉",
      `Total: $${totalPrice.toFixed(2)}\n\nYour food is on the way!`,
      [
        {
          text: "OK",
          onPress: () => {
            get().clearCart();
          }
        }
      ]
    );
    return true;
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().items.reduce((sum, item) => {
      const safePrice = item.price ?? 0;
      const customizationsPrice = item.customizations.reduce((cSum, c) => cSum + (c.price ?? 0), 0);
      return sum + (safePrice + customizationsPrice) * item.quantity;
    }, 0);
  },
})); 