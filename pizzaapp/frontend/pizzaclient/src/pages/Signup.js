import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';

 function Signup() {
    const [user, setUser] = useState({ name: '', pass: '' , mail : '' });
    const navigate = useNavigate();

    function handleChange(e) {
        setUser({ ...user, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        axios.post('http://localhost:7000/signup', user)
            .then(() => console.log("Data sent success"))
            .catch((err) => console.error(err));
        alert("Sign Up Success click the Login to continue");
        setUser({ name: '', pass: '' , mail : ''});
        navigate('/login');
    }
    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: '90vh' }}
        >
            <div className="border rounded shadow p-4 bg-white" style={{ width: 500 }}>
                <form className="form-horizontal" onSubmit={handleSubmit}>
                    <h2 className="text-center mb-4">Sign Up</h2>
                    <div className="d-flex align-items-center mb-3">
                        <label htmlFor="name" className="me-3 mb-0" style={{ width: 110 }}>User Name:</label>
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
                    <div className="d-flex align-items-center mb-3">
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
                    </div> 
                    <div className="d-flex align-items-center mb-3">
                        <label htmlFor="pass" className="me-3 mb-0" style={{ width: 110 }}>Email:</label>
                        <input
                            type="email"
                            id="mail"
                            name="mail"
                            className="form-control"
                            required
                            value={user.mail}
                            onChange={handleChange}
                        />
                    </div> <br />
                    <p>Already have an Account?<NavLink to={'/login'} >Login</NavLink></p>
                    <div className='d-flex justify-content-center'>
                        <input type="submit" value="Sign Up" className="btn btn-primary w-50" />
                    </div> <br />
                </form>
            </div>
        </div>
    )
}
export default Signup;