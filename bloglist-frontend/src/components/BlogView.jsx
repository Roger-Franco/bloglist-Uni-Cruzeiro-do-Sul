import React, { useEffect, useState } from 'react';
import { useMatch, useNavigate } from 'react-router-dom';
import { initializeBlogs, removeBlog, updateBlog, updateComment } from '../reducers/blogReducer';
import { useDispatch } from 'react-redux';
import './BlogView.css';

const BlogView = ({blog, getBlogs}) => {
  if (!blog || blog === undefined) {
     return null;
   }
  const [likes, setLikes] = useState(blog.likes && blog.likes);
  const [comments, setcomments] = useState(blog.comments);
  const dispatch = useDispatch()
  const navigate = useNavigate();

  useEffect(() => {
      const updateLikes = async () => {
        const blogUpdated = { ...blog, likes: likes};
        dispatch(updateBlog(blogUpdated));
      };
      updateLikes();
      dispatch(initializeBlogs()) 
    }, [likes]);

    const addComment = async (event) => {
      event.preventDefault();
      const comment = event.target.comment.value
      setcomments(comments.concat(comment));
      dispatch(updateComment(blog.id, comment));
      dispatch(initializeBlogs()) 
      event.target.comment.value = '';
    };

    const removeBlog2 = async () => {
        const result = window.confirm(`remove blog ${blog.title} by ${blog.author}`);
        if (!result) return;
        dispatch(removeBlog(blog.id));
        getBlogs();
        navigate('/');
    };


  
  return (
    <div className="blogViewCard">
      <h2>BlogView</h2>
      <h3>{blog.title}</h3>
      <p>{blog.url}</p>
      <p>{likes} likes <button className='addLike' onClick={() => setLikes(likes + 1)}>like</button></p>
      <p>added by {blog.author}</p>
    <b>comments</b>
    <form onSubmit={addComment}>
      <input 
      className='addCommentInput'
        id="comment"
        type="text"
        name="comment"
        placeholder="write your comment here"
      />
      <button className='addComment' type="submit">add comment</button>
    </form>
    <ul>
      {comments.map((comment, index) => (
        <li key={index}>{comment}</li>
      ))}
    </ul>
      {blog.user && (
            <button id="remove-button" onClick={removeBlog2}>
              remove blog
            </button>
          )}
    </div>
  );
}

export default BlogView;
