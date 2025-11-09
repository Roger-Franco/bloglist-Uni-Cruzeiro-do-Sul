import { createSlice, current } from '@reduxjs/toolkit'
import userService from '../services/login'
import blogService from '../services/blogs'

const initialState = null

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action) {
      return action.payload
    }
  }
})

export const { setUser } = userSlice.actions

// export const initializeUsers = () => {
//   return async dispatch => {
//     const users = await userService.getAll()
//     dispatch(setUser(users))
//   }
// }

export const login = (username, password) => {
  return async dispatch => {
    const user = await userService.login({ username, password })
    dispatch(setUser(user))
    window.localStorage.setItem("loggedBlogappUser", JSON.stringify(user));
    blogService.setToken(user.token);
  }
}

export const initializeUser = () => {
  return async dispatch => {
    const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      dispatch(setUser(user));
      blogService.setToken(user.token);
    }
  }
}

export const logout = () => {
  return async dispatch => {
    window.localStorage.removeItem("loggedBlogappUser");
    dispatch(setUser(null));
  }
}

export default userSlice.reducer