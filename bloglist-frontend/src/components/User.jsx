import React from 'react';
import { Link } from 'react-router-dom';

const User = ({user}) => {
  if (!user) {
    return null
  }
  return (
    <div>
      <h2>{user.name}</h2>
      {/* <p>{user.name}</p> */}
      <strong>added blogs</strong>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
            {/* <p>{blog.title}</p> */}
          </li>
        ))}
      </ul>
      {/* <ul>
        {user && user.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul> */}
    </div>
  );
}

export default User;
