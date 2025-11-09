import { useState, useEffect, useRef } from "react";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import loginService from "./services/login";
import "./index.css";
import LoginForm from "./components/LoginForm";
import BlogForm from "./components/BlogForm";
import Togglable from "./components/Togglable";
import { useDispatch, useSelector } from 'react-redux';
import { errorMessage } from './reducers/notificationReducer';
import { createBlog, initializeBlogs } from './reducers/blogReducer';
import {initializeUser, login, logout} from './reducers/loginReducer'
import { initializeUsers } from './reducers/usersReducer';
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import Users from './components/Users';
import Blogs from './components/Blogs';
import User from './components/User';
import BlogView from './components/BlogView';
const Notification = ({ message, className }) => {
  if (message === null) {
    return null;
  }

  return <div className={className}>{message}</div>;
};

const Footer = () => {
  const footerStyle = {
    color: "green",
    fontStyle: "italic",
    fontSize: 16,
  };
  return (
    <div style={footerStyle}>
      <br />
      <em>
        Blog app, Department of software engineering, University of Cruzeiro do Sul 2025
      </em>
    </div>
  );
};

const App = () => {
  const [loginVisible, setLoginVisible] = useState(false);
  const [blogs2, setBlogs] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage2, setErrorMessage] = useState(null);

  const dispatch = useDispatch()

  const {notification, blogs, userLogin, users} = useSelector(state => state)

  const match = useMatch('/users/:id')
  const user = match ? users.find(user => user.id === match.params.id) : null
  // const user = match ? users.find(user => user.id === Number(match.params.id)) : null

  const matchBlog = useMatch('/blogs/:id');
    const blog = matchBlog ? blogs.find((blog) => blog.id === matchBlog.params.id) : null;

  const noteFormRef = useRef();

  const getBlogs = async () => {
    const blogs2 = await blogService.getAll();
    setBlogs(blogs2);
  };
  useEffect(() => {
    dispatch(initializeBlogs()) 
    dispatch(initializeUser()) 
    dispatch(initializeUsers()) 
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      dispatch(login(username, password))
      setUsername("");
      setPassword("");
    } catch (exception) {
      dispatch(errorMessage("Wrong credentials blablabla"));
      setTimeout(() => {
        dispatch(errorMessage(null));
      }, 5000);
      }
    };
  function logOut() {
    dispatch(logout())
  }

  const postBlog = async (blogObject) => {
    noteFormRef.current.toggleVisibility();
    dispatch(createBlog(blogObject))
    setErrorMessage(blogObject.title + " by " + blogObject.author + " added");
    setTimeout(() => {
      setErrorMessage(null);
    }, 5000);
  };

  return (
    <div>
      <h2>Blogs</h2>

      <Notification
        message={notification}
        className={!userLogin ? "error" : "added"}
      />
      <div style={{display: 'flex', gap: '10px', backgroundColor: 'lightgrey', padding: '10px', borderRadius: '5px'}}>
        <p>
        <Link to="/">blogs</Link>
        </p>
        <p>
        <Link to="/users">users</Link>
        </p>
      {
        !userLogin && (
          <Togglable buttonLabel="log in">
            <LoginForm
              username={username}
              password={password}
              handleUsernameChange={({ target }) => setUsername(target.value)}
              handlePasswordChange={({ target }) => setPassword(target.value)}
              handleSubmit={handleLogin}
            />
          </Togglable>
        )
        // loginForm()
      }
      {/* <div> */}
        {userLogin && (
          <p> 
            {userLogin.name} logged in {" "}
            <button onClick={logOut}>logout</button>{" "}
          </p>
      )}
      {/* </div> */}
      </div>
      <Routes>
        <Route path='/users' element={<Users users={users} />} />
        <Route path='/users/:id' element={<User user={user} />} />
        <Route path='/' element={<Blogs blogs={blogs} setErrorMessage={setErrorMessage} getBlogs={getBlogs} noteFormRef={noteFormRef} />} />
        <Route path='/blogs/:id' element={<BlogView blog={blog} getBlogs={getBlogs} />} />

      </Routes>
      <Footer />
    </div>
  );
};

export default App;
