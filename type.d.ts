// ============ User ============
export interface User {
  $id: string;
  name: string;
  email: string;
  avatar?: string;
}

// ============ Cart ============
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

export interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, customizations: CartCustomization[]) => void;
  increaseQty: (id: string, customizations: CartCustomization[]) => void;
  decreaseQty: (id: string, customizations: CartCustomization[]) => void;
  clearCart: () => void;
  checkout:() => Promise<boolean>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// ============ Auth ============
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  setUser: (user: User | null) => void;
} 

// ============ Component Props ============
export interface CustomInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric";
}

export interface CustomButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  style?: string;
  textStyle?: string;
} 