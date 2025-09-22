import axios from 'axios';
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { NavLink, useNavigate } from 'react-router-dom';
import AuthContext from './AuthContext';
import { useContext } from 'react';
import { toast } from 'react-toastify';

 function Login() {

  const { login, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: '', pass: '' });

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    axios.post('http://localhost:7000/login', user)
      .then((res) => {
        if (res.data && res.data.name === user.name && res.data.pass === user.pass) {
          toast.success(`Login Success For User : ${user.name}`, {
            autoClose: 1500,
            closeButton: true,
          });
          setTimeout(() => {
            login();
            navigate('/');
          }, 2500);
        } else {
          toast.error(`Enter the correct username or password`, {
            autoClose: 5000,
            closeButton: true,
          });
          logout();
        }
        setUser({ name: '', pass: '' });
      })

  }


  return (
    <>
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '90vh' }}
    >
      
      <div className="border  rounded shadow p-4" style={{ width: 500 }}>
        <form className="form-horizontal" onSubmit={handleSubmit}>
          <h2 className="text-center mb-4">Login</h2>
          <div className="d-flex align-items-center mb-3">
            <label htmlFor="name" className="me-3 mb-0" style={{ width: 110 }}>Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-control"
              required
              value={user.name}
              onChange={handleChange}
            />
          </div>
          <div className="d-flex align-items-center mb-3 ">
            <label htmlFor="pass" className="me-3 mb-0" style={{ width: 110 }}>Password:</label>
            <input 
              type="password"
              id="pass"
              name="pass"
              className="form-control"
              required
              value={user.pass}
              onChange={handleChange}
            />
          </div> <br />
          <p>Don't have an Account? <NavLink to={'/signup'} >Sign Up</NavLink></p>
          <div className='d-flex justify-content-center'>
            <input type="submit" value="Login" className="btn btn-success w-50" />

          </div> <br />
        </form>
      </div>
    </div>
    </>
  );
}
export default Login;