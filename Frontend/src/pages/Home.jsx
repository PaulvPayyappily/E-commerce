import {  useNavigate } from "react-router-dom";
import Cards from "../components/Cards";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import React, { useEffect, useState } from "react";


export default function Home(){
    const [items,setItems] = useState(null);
    const navigate = useNavigate();

    const verifyToken = async () => {

        const token = localStorage.getItem('jsonwebtoken');
        console.log('The Token sent for verification:', token);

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
        verifyToken();

        fetch(`${import.meta.env.VITE_API_URL}/getproducts`)
            .then(res => res.json())
            .then(data => {
                setItems(data.products);
                console.log("Fetched products:", data.products); // Successfully logs the data here!
            }) 
            .catch(error => console.error("Error fetching data:", error));
    }, []);

    return(
        <>
        <div >
        <Navbar />
        </div>
        <div className="container mx-auto my-12 px-10  overflow-x-hidden">
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5">
        {items?.map((item, index) => (
          <Cards item={item} key={index}/>
        ))}
        </div>
        </div>
        <div className=" bottom-0 w-full">   
        <Footer />
        </div>
        </>
    )
}