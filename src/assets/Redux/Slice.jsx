import { createSlice } from '@reduxjs/toolkit'

// export const cartSlice = createSlice({
//   name: 'cart',
//   initialState: {
//     items: []
//   },

//   reducers: {

//     addToCart: (state, action) => {
//       const item = action.payload;

//       // Check if item already exists
//       const exist = state.items.find(i => i.id === item.id);

//       if (exist) {
//         exist.qty += 1;     // if already added, simply increase qty
//       } else {
//         state.items.push({ ...item, qty: 1 });  // NEW: add qty:1
//       }
//     },

//     removeFromCart: (state, action) => {
//       state.items = state.items.filter(item => item.id !== action.payload);
//     },

//     increaseQty: (state, action) => {
//       const item = state.items.find(i => i.id === action.payload);
//       if (item) item.qty += 1;
//     },

//     decreaseQty: (state, action) => {
//       const item = state.items.find(i => i.id === action.payload);
//       if (item && item.qty > 1) {
//         item.qty -= 1;
//       }
//     },
//   }
// })

// export const { addToCart, removeFromCart, increaseQty, decreaseQty } =
//   cartSlice.actions;

// export default cartSlice.reducer;



const saveCartToLocalStorage = (items) => {
  localStorage.setItem("mycart", JSON.stringify(items));
};

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: JSON.parse(localStorage.getItem("mycart")) || []
  },
  reducers: {
    addToCart: (state, action) => {
      const exist = state.items.find(i => i.id === action.payload.id);
      if (exist) {
        exist.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
      saveCartToLocalStorage(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      saveCartToLocalStorage(state.items);
    },
    increaseQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.qty += 1;
      saveCartToLocalStorage(state.items);
    },
    decreaseQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.qty > 1) item.qty -= 1;
      saveCartToLocalStorage(state.items);
    },
  },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty } = cartSlice.actions;
export default cartSlice.reducer;
