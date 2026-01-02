import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  token: null
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginProcess: (state,action) => {
     state.user = action.payload.user
     state.token = action.payload.token
    },
    logoutProcess: (state) => {
      state.user = null
      state.token = null
    },
  },
})

// Action creators are generated for each case reducer function
export const { loginProcess,logoutProcess } = authSlice.actions

export default authSlice.reducer