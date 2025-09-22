
import { NavLink, useNavigate } from 'react-router-dom'
import logo from './assets/logo.png'
import 'bootstrap/dist/css/bootstrap.min.css'
import AuthContext from './AuthContext';
import { useContext } from 'react';
import '../Styles/Login.css';
import { toast } from 'react-toastify';

function Navbar() {
    const navigate = useNavigate();
    const { isAuth, login, logout } = useContext(AuthContext);
    function logoutbtn() {
        toast.info(`Logout SuccessFully!!`, {
            autoClose: 1000,
            closeButton: true,
        });
        setTimeout(() => {
            logout();
            navigate('/login');
        },2000)
        
    }
    return (
        <nav className=" container navbar navbar-expand-lg navbar-dark bg-black px-4">
            <NavLink className="nav-link mx-2" exact="true" to="/">
                <div className="navbar-brand d-flex align-items-center me-3">
                    <span>Pizzeria</span>
                    <img src={logo} alt="Logo" style={{ height: 40, marginLeft: 8 }} />
                </div>
            </NavLink>
                <div className="navbar-nav">
                    <NavLink className="nav-link mx-2 " to="/ourpizza">Order Pizza</NavLink>
                    <NavLink className="nav-link mx-2 " to="/buildpizza">Build Ur Pizza</NavLink>
                </div>
                <div className='ms-auto navbar-nav gap-3 border-0'>

                    {!isAuth ? (
                        <NavLink to="/login" className="nav-link mx-2">
                            Login
                        </NavLink>
                    ) : (
                        <button onClick={logoutbtn} className="logout-btn" >Logout</button>
                    )}

                    <NavLink to="/cart">
                        <button style={{ color: 'white' }} className="btn btn-warning ms-auto fw-bold me-4">
                            Shopping cart🛒
                        </button>
                    </NavLink>
                </div>
           
        </nav>
    )
}
export default Navbar;