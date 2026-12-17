import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

const STORAGE_KEY = 'stockroom-cart-v1';
function loadCart() {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(items)) return { cart: { items } };
  } catch (error) {
    console.warn('Could not load cart', error);
  }
  return undefined;
}

export const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: loadCart(),
});

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().cart.items));
  } catch (error) {
    console.warn('Could not persist cart', error);
  }
});
