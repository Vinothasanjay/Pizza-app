import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
 function BuildPizza() {
    const [data, setData] = useState([]);
    const [selected, setSelected] = useState({});
    const [total, setTotal] = useState(0);
    const handleBuildPizza = () => {
        const selectedToppingsArray = Object.keys(selected).filter(id => selected[id]);
        
        const selectedToppingsNames = selectedToppingsArray.map(id => {
            const ingredient = data.find(item => item._id === id);
            return ingredient ? ingredient.tname : 'Unknown';
        });

        // console.log('Selected toppings:', selectedToppingsNames);
        axios.post('http://localhost:7000/buildcart', { toppings: selectedToppingsNames, total })
            .then(() => toast.success("Added to cart"))
            .catch((err) => console.error(err));
    };


    useEffect(() => {
        axios.get('http://localhost:7000/getIngredients')
            .then((res) => {
                setData(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    useEffect(() => {
        // Calculate total cost every time selection changes
        let sum = 250;
        sum += data.reduce(
            (acc, item) => selected[item._id] ? acc + item.price : acc, 0
        );
        setTotal(sum);
    }, [selected, data]);

    const handleToggle = (id) => {
        setSelected(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    return (
        <div className='container text-center py-4'>
            <p className="mb-4">
                Pizzeria now gives you options to build your own pizza. Customize your pizza by choosing ingredients from the list given below
            </p>
            <p><strong>Base Price : ₹250</strong></p>
            <div className="d-flex justify-content-center">
                <table className="table table-striped table-bordered w-auto">
                    <tbody>
                        {data.map((item) => (
                            <tr key={item._id} >
                                <td style={{width:230,textAlign:"left"}}>
                                    <img
                                        src={item.image}
                                        alt={item.tname}
                                        style={{ width: 65, height: 65, objectFit: "cover"}}
                                    />
                                </td>
                                <td className="text-left sans-text fw-bold" style={{ minWidth: 200 }}>
                                    {item.tname} {" "}
                                ₹{item.price.toFixed(2)}
                                </td>
                                 
                                
                                <td style={{minWidth:200}}>
                                    <input
                                        type="checkbox"
                                        checked={!!selected[item._id]}
                                        onChange={() => handleToggle(item._id)}
                                        style={{ marginRight: 6 }}
                                    />
                                    <span style={{ color: "#FFD700", fontWeight: 500 }}>Add</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                
            <div className="text-left fs-5 fw-bold my-2" style={{ color: "blue",textAlign:"left" }}>
                Total Cost : {total}
            </div>
            </table>
            </div>
            <button className="btnfw-bold px-4  py-2 mb-2" onClick={handleBuildPizza} style={{background:"black",color:"orange",width:150}}>
                Build Ur Pizza
            </button>
            <div className='text-center ' style={{color:"orange"}}>
               <p>Copyrights &copy; 2017 Pizzeria.All Rights Reserved</p>
            
        </div>
        </div>
        
    );
}
export default BuildPizza;