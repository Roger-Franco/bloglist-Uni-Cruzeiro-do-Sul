import { createSlice, current } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const initialState = [
  {
    content: 'reducer defines how redux store works',
    important: true,
    id: 1,
  },
  {
    content: 'state of store can contain any data',
    important: false,
    id: 2,
  },
  {
    content: 'state of store can contain any data 2',
    important: false,
    id: 3,
  },
  {
    content: 'state of store can contain any data 3',
    important: false,
    id: 4,
  },
]
const user = localStorage.getItem('loggedBlogappUser')
  ? JSON.parse(localStorage.getItem('loggedBlogappUser'))
  : null


const generateId = () =>
  Number((Math.random() * 1000000).toFixed(0))

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    toggleImportanceOf(state, action) {
      const id = action.payload
      const noteToChange = state.find(n => n.id === id)
      const changedNote = {
        ...noteToChange,
        important: !noteToChange.important
      }
      return state.map(note =>
        note.id !== id ? note : changedNote
      )
    },
    appendBlog(state, action) {
      state.push(action.payload)
    },
    setBlogs(state, action) {
      return action.payload
    },

    deleteBlog(state, action) {
      console.log(action, 'action remove')
      const id = action.payload
      return state.filter(note => note.id !== id)
    }
  },
})


export const { likeBlog, appendBlog, setBlogs, deleteBlog } = blogSlice.actions

export const initializeBlogs = () => {
  return async dispatch => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs))
  }
}

export const createBlog = content => {
  return async dispatch => {
    const newBlog = await blogService.create(content)
    dispatch(appendBlog(newBlog))
  }
}

export const updateBlog = async (blog) => {
  const id = blog.id
  const lastComment = blog.comments[blog.comments.length - 1];
  const updatedBlog = await blogService.update(id, blog)

}

export const updateComment = async (id, comment) => {
  const response = await blogService.updateComment(id, { comment });
  return response.data;
};

export const removeBlog = (id) => {
  return async dispatch => {
    await blogService.remove(id)
    dispatch(deleteBlog(id))
  }
}

export default blogSlice.reducer
