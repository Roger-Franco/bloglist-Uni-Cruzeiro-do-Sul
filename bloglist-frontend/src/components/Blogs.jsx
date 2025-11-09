import React, { useRef } from 'react';
import Blog from './Blog';
import Togglable from './Togglable';
import BlogForm from './BlogForm';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { createBlog } from '../reducers/blogReducer';

const Blogs = ({blogs, setErrorMessage, getBlogs}) => {

  const dispatch = useDispatch()

  const noteFormRef = useRef();

  const postBlog = async (blogObject) => {
      noteFormRef.current.toggleVisibility();
      // event.preventDefault()
      // const blogObject = {
      //   title: event.target.title.value,
      //   author: event.target.author.value,
      //   url: event.target.url.value,
      // }
      dispatch(createBlog(blogObject))
      // blogService.create(blogObject).then((returnedBlog) => {
      //   setBlogs(blogs2.concat(returnedBlog));
      // });
  
      // event.target.title.value = ''
      // event.target.author.value = ''
      // event.target.url.value = ''
      setErrorMessage(blogObject.title + " by " + blogObject.author + " added");
      setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
    };

  return (
    <div>
      <h3>create New Blog</h3>
          <Togglable buttonLabel="create new blog" ref={noteFormRef}>
            <BlogForm createBlog={postBlog} />
          </Togglable>
          {[...blogs]
            .sort((a, b) => b.likes - a.likes)
            .map((blog) => (
              <Link to={`/blogs/${blog.id}`} key={blog.id} style={{ textDecoration: 'none', color: 'black' }}>
                <Blog key={blog.id} getBlogs={getBlogs} blog={blog} />
                </Link>
            ))}
    </div>
  );
}

export default Blogs;
