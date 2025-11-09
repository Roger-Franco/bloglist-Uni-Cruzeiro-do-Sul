import { createSlice } from '@reduxjs/toolkit'

const noteSlice = createSlice({
  name: 'notification',
  initialState: null,
  reducers: {
    errorMessage(state, action) {
      // console.log(action.payload, 'action.payload')
      // console.log(action, 'action')
      // console.log(state, 'state')
      return action.payload
    },
  },
})

export const { errorMessage } = noteSlice.actions


export default noteSlice.reducer
