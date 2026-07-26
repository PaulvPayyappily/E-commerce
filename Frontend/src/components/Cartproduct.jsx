import React, { useState } from 'react';
import { FaCartPlus, FaHeart } from "react-icons/fa";
import { Navigate, useNavigate } from 'react-router-dom';

const Cartproduct = ({ item , onQuantityChange ,onProductremoval }) => {
  const [quantity, setQuantity] = useState(item.quantity || 1);
  const navigate = useNavigate()

  const updateQuantity = async (id, qty) => {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/quantity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, qty })
    });
    const data = await res.json();
    console.log(data.data);

  } catch (error) {
    console.error("Error updating quantity:", error);
  }
};

  const increment = async () => {
    const id=item.id
    const qty = quantity +1
    setQuantity(qty)
   await updateQuantity(id,qty)
   onQuantityChange(item.id, qty);
  }

  const decrement = async () => {
  const id = item.id;
  let qty = quantity - 1;

  if (qty < 1) {
    qty = 1;
  }

  setQuantity(qty);
  await updateQuantity(id, qty);
  onQuantityChange(item.id, qty);
};


const removeProduct = async (productId) => {

  const token = localStorage.getItem('jsonwebtoken');

  try {
    const resdata = await fetch(`${import.meta.env.VITE_API_URL}/removeproduct`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ id: productId }) 
    });

    if (!resdata.ok) {
      localStorage.removeItem('jsonwebtoken');
      navigate("/signin");
      return;
    }

    const data = await resdata.json();
    console.log('Product Removed:', data.data);
    alert("Product Removed Successfully")
    onProductremoval(item.id)

  } catch (error) {
    console.error('Error removing product:', error);
    localStorage.removeItem('jsonwebtoken');
    navigate("/signin");
  }
};

  console.log(item)

  return (
    <div className="w-full bg-gray-900 text-white rounded-lg p-6 shadow-md border border-gray-700">
      <div className="h-52 w-full rounded-lg mb-4 flex items-center justify-center">
        <img src={item.thumbnail} alt={item.title} />
      </div>

      <h2 className="text-xl font-bold text-blue-400 mb-2">{item.title}</h2>

      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-bold text-blue-400">${(parseFloat(item.price)*parseFloat(quantity)).toFixed(2)}</span>
        <span className="text-blue-400 ml-2">({item.rating} Rating)</span>
      </div>

      <hr className="border-gray-700 my-3" />

      <div className="flex justify-between items-center">
        <div>
          <label className="block text-sm text-blue-300 mb-1">Color</label>
          <div className="flex space-x-2">
            <div className="w-5 h-5 rounded-full bg-black border border-white"></div>
            <div className="w-5 h-5 rounded-full bg-blue-600"></div>
            <div className="w-5 h-5 rounded-full bg-pink-500"></div>
            <div className="w-5 h-5 rounded-full bg-teal-500"></div>
          </div>
        </div>

        <div>
          <label className="block text-sm text-blue-300 mb-1">Qty:</label>
          <div className="flex items-center bg-gray-800 rounded-md">
            <button onClick={decrement} className="px-2 text-lg font-bold">−</button>
            <span>{quantity}</span>
            <button onClick={increment} className="px-2 text-lg font-bold">+</button>
          </div>
        </div>
      </div>

      <hr className="border-gray-700 my-4" />

      <div className="flex space-x-4 justify-center ">
  <button className="flex items-center justify-center w-10 h-10 border border-gray-600 rounded-md hover:bg-red-500 transition mr-3">
    <FaHeart />
  </button>
  
  <div className="ml-auto">
    <button onClick={() => removeProduct(item.id)} className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-semibold transition">
      <FaCartPlus /> Remove
    </button>
  </div>
</div>

    </div>
  );
};

export default Cartproduct;
