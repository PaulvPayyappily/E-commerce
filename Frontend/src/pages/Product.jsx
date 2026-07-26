import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductDetail from '../components/ProductDetail';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Product = () => {
    const [product, setProduct] = useState(null);  
    const { id } = useParams();
    const navigate = useNavigate()  

    const verifyToken = async () => {

        const token = localStorage.getItem('jsonwebtoken');

        try {
            const verifyRes = await fetch(`${import.meta.env.VITE_API_URL}/verify`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            const verifyresdata = await verifyRes.json();
            console.log('Verification response:', verifyresdata);

            if(!verifyRes.ok){

              localStorage.removeItem('jsonwebtoken');
              navigate("/signin");
        }

      } catch (error) {
        console.error('Token verification failed:', error);
        localStorage.removeItem('jsonwebtoken');
        navigate("/signin");
      }
    };


    useEffect(() => {

        verifyToken()

        fetch(`${import.meta.env.VITE_API_URL}/getproduct/${id}`)  
            .then(res => res.json())
            .then(data => setProduct(data.product))  
            .catch(error => console.error("Error fetching product:", error));
    }, []); 

    return (
        <>
        <div>
            <Navbar />
        </div>
        <div className='m-12 overflow-x-hidden'>
        {product && <ProductDetail product={product}/>}
        </div>
        <div className='bottom-0'>
            <Footer />
        </div>
        </>
    );
};

export default Product;
