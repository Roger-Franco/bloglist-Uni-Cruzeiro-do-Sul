import { configureStore } from '@reduxjs/toolkit'

import notificationReducer from './reducers/notificationReducer'
import blogReducer from './reducers/blogReducer'
import loginReducer from './reducers/loginReducer'
import usersReducer from './reducers/usersReducer'
// import filterReducer from './reducers/filterReducer'

const store = configureStore({
  reducer: {
    notification: notificationReducer,
    blogs: blogReducer,
    userLogin: loginReducer,
    users: usersReducer
    // notes: noteReducer,
    // filter: filterReducer
  }
})

export default store