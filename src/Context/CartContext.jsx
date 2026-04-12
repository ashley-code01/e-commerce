import { createContext, useContext, useReducer, useCallback } from "react";

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find((i) => i.id === action.product.id);
      return {
        ...state,
        cart: existing
          ? state.cart.map((i) =>
              i.id === action.product.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          : [...state.cart, { ...action.product, quantity: 1 }],
      };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((i) => i.id !== action.id),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        cart: state.cart
          .map((i) =>
            i.id === action.id ? { ...i, quantity: action.quantity } : i
          )
          .filter((i) => i.quantity > 0),
      };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "TOGGLE_WISHLIST":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    cart: [],
    wishlist: [],
  });

  const addToCart = useCallback(
    (product) => dispatch({ type: "ADD_TO_CART", product }),
    []
  );
  const removeFromCart = useCallback(
    (id) => dispatch({ type: "REMOVE_FROM_CART", id }),
    []
  );
  const updateQty = useCallback(
    (id, quantity) => dispatch({ type: "UPDATE_QTY", id, quantity }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: "CLEAR_CART" }), []);
  const toggleWishlist = useCallback(
    (id) => dispatch({ type: "TOGGLE_WISHLIST", id }),
    []
  );

  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = state.cart.reduce(
    (sum, i) => sum + (i.currentPrice ?? i.price) * i.quantity,
    0
  );
  const isInWishlist = (id) => state.wishlist.includes(id);
  const isInCart = (id) => state.cart.some((i) => i.id === id);

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        wishlist: state.wishlist,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        isInWishlist,
        isInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
