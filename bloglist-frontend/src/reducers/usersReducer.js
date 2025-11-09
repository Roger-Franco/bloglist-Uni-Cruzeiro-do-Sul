import { createSlice, current } from '@reduxjs/toolkit'
import usersService from '../services/users'


const UsersSlice = createSlice({
  name: 'users',
  initialState: [],
  reducers: {

    setUsers(state, action) {
      return action.payload
    }
  },
})


export const { setUsers } = UsersSlice.actions

export const initializeUsers = () => {
  return async dispatch => {
    const users = await usersService.getAll()
    dispatch(setUsers(users))
  }
}

export default UsersSlice.reducer
