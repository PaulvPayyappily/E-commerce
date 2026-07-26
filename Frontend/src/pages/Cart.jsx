import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Cartproduct from '../components/Cartproduct';
import TotalCard from '../components/TotalCard';


const Cart = () => {
    const [items, setItems] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {

        const fetchData = async () => {
        const token = localStorage.getItem('jsonwebtoken');
        try {

            const resdata = await fetch(`${import.meta.env.VITE_API_URL}/getcartproducts`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const data = await resdata.json();
            console.log('Verification response:', data.data);

            setItems(data.data || []);

            if (!resdata.ok) {
                localStorage.removeItem('jsonwebtoken');
                navigate("/signin");
                console.log(data.ok)
            }
        } catch (error) {
            console.error('Token verification failed:', error);
            localStorage.removeItem('jsonwebtoken');
            navigate("/signin");
            console.log(data.ok)
        }
        };
        fetchData()
    }, []);


    const updateItemQuantity = (id, newQuantity) => {
  setItems((prevItems) =>
    prevItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    )
  );
};

   const removeProduct = (id) => {
  setItems((prevItems) => prevItems.filter(item => item.id !== id));
    };

    return (
        <>
            <div>
                <Navbar />
            </div>

            <div className="container mx-auto my-12 px-10 overflow-x-hidden">
                {items.length ===0 ?(
                    
                    <div className="flex flex-col items-center justify-center py-28 px-4 text-center text-gray-700">
                        <h2 className="text-3xl font-semibold mb-2">Your Cart is Empty</h2>
                        <p className="mb-6 max-w-md mx-auto text-gray-500">
                             Looks like you haven't added anything to your cart yet. Start shopping
                             now and discover amazing products!
                        </p>
                        <a
                         href="/home"
                         className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
                        >
                        Start Shopping
                         </a>
                    </div>

                    ):(
                <div className="flex flex-col gap-5 px-4">

                    {items.map(item => (
                         <Cartproduct item={item} key={item.id} onQuantityChange={updateItemQuantity}  onProductremoval={removeProduct}/>
                    ))}
                    <TotalCard items={items} />
                    </div>
                    )}
            </div>

            <div className="bottom-0 w-full">
                <Footer />
            </div>
        </>
    );
};

export default Cart;
