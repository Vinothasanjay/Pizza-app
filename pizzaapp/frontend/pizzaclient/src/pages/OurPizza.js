import React, { useEffect, useState, useContext } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import AuthContext from './AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

function OurPizza() {
    const navigate = useNavigate();
    const { isAuth } = useContext(AuthContext);
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:7000/getPizza')
            .then(res => setData(res.data)) 
            .catch(err => console.log(err));
    }, []);

    function addCart(id) {
        if (!isAuth) {
            toast.warn(`Login To Add Items In Cart`, {
                autoClose: 2000,
                closeButton: true,
            });
            setTimeout(() => {
                navigate('/login');
            }, 2500);
        } else {
            axios.post('http://localhost:7000/addCart', { id })
                .then(() => {
                    toast.success(`Item Added To The Cart`, {
                        autoClose: 2000,
                        closeButton: true,
                    });
                })
                .catch((err) => console.error(err));
        }
    }

    // group pizzas 2 per row
    const pizzaRows = [];
    for (let i = 0; i < data.length; i += 2) {
        pizzaRows.push(data.slice(i, i + 2));
    }

    return (
        <div className="container mt-4">
            <div className="row">
                {pizzaRows.map((row, rowIndex) => (
                    row.map((pizza) => (
                        <div className="col-md-6 mb-4" key={pizza._id}>
                            <div className="card h-100">
                                <div className="row g-0">

                                    {/* Left: Name + Price */}
                                    <div className="col-2">
                                        <div className="card-body">
                                            <h5 className="card-title" style={{ fontSize: "17px", fontWeight: "bold" }}>
                                                {pizza.name}
                                            </h5>
                                            {pizza.type === "veg" ?
                                                <span style={{ color: "green", marginLeft: "18px" }}>&square;</span> :
                                                <span style={{ color: "red", marginLeft: "18px" }}>■</span>}
                                            <p><strong>₹{pizza.price.toFixed(2)}</strong></p>
                                        </div>
                                    </div>

                                    {/* Middle: Description */}
                                    <div className="col-7 align-items-center">
                                        <p>{pizza.description}</p>
                                        <p><b>Ingredients:</b> {pizza.ingredients.join(', ')}</p>
                                        <p><b>Toppings:</b> {pizza.topping.join(', ')}</p>
                                    </div>

                                    {/* Right: Image + Button */}
                                    <div className="col-3 text-center">
                                        <img
                                            src={pizza.image}
                                            alt={pizza.name}
                                            className="img-fluid rounded"
                                            style={{ width: "130px", marginTop: "10px" }}
                                        />
                                        <button
                                            onClick={() => addCart(pizza._id)}
                                            className="btn btn-warning"
                                            style={{ marginTop: "4px", color: "white" }}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))
                ))}
            </div>
        </div>
    );
}

export default OurPizza;
