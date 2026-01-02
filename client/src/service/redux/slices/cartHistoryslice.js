import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [],
}

export const cartHistorySlice = createSlice({
  name: 'cartHistory',
  initialState,
  reducers: {
    addToCart: (state,action) => {

    const existData = state.data.find(item => item.id == action.payload.id)
    if(existData)
    {
        existData.quantity += 1;
    }else{
        state.data.push(action.payload)
    }
     
    },
    removeFromCart: (state,action) => {
        state.data = state.data.filter(item => item.id != action.payload.id)
    },
  },
});


// Action creators are generated for each case reducer function
export const { addToCart,removeFromCart } = cartHistorySlice.actions

export default cartHistorySlice.reducer