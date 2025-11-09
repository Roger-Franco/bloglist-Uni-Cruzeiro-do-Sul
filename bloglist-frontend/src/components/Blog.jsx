import { useEffect, useState } from "react";
import blogService from "../services/blogs";
import { useDispatch, useSelector } from 'react-redux';
import { likeBlog, removeBlog, updateBlog } from '../reducers/blogReducer';

const Blog = ({ blog, getBlogs }) => {
  const [visible, setVisible] = useState(false);
  const [likes, setLikes] = useState(blog.likes);

  const dispatch = useDispatch()

  const blogStyle = {
    border: "solid",
    borderWidth: 1,
    marginBottom: 5,
    padding: 10,
    textDecoration: "none",
    color: "black",
    backgroundColor: "#e7e7e7",
    borderRadius: 5,
    fontWeight: 'bold'
  };
  useEffect(() => {
    const updateLikes = async () => {
      const blogUpdated = { ...blog, likes: likes};
    dispatch(updateBlog(blogUpdated));
    };
    updateLikes();
  }, [likes]);


  const removeBlog2 = async () => {
    const result = window.confirm(`remove blog ${blog.title} by ${blog.author}`);
    if (!result) return;
    dispatch(removeBlog(blog.id));
    getBlogs();
  };

  return (
    <div className="blog" style={blogStyle}>
      {blog.title} - {blog.author}{" "}
    </div>
  );
};

export default Blog;
