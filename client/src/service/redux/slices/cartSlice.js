import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  status: false,
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    openCart: (state,action) => {
     state.status = true
    },
    closeCart: (state) => {
        state.status = false
    },
  },
})

// Action creators are generated for each case reducer function
export const { openCart,closeCart } = cartSlice.actions

export default cartSlice.reducer