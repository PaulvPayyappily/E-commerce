import React, { useEffect, useState } from 'react';
import Navbar from "../components/Navbar";
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';

const Contact = () => {

  const navigate = useNavigate()

  const verifytoken =async ()=>{

    const token = localStorage.getItem('jsonwebtoken')

    try {
      const verifyres = await fetch(`${import.meta.env.VITE_API_URL}/verify`,{

        method:'GET',
        headers:{
          'content-type':'aplication/json',
          'Authorization':`Bearer ${token}`
        }
      })

      console.log(verifyres.ok)

      if(!verifyres.ok){
        
        console.log("Verification failed")
        navigate("/signin");

      }
      console.log("Verification successfull")

    } catch (error) {

      console.log(error)
      localStorage.removeItem('jsonwebtoken')
        navigate('/signin')
        console.log("Verification failed")
      
    }

  }

    verifytoken()



  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
    <Navbar/>
    <div className="container mx-auto p-8 bg-white shadow-lg rounded-lg mt-8 max-w-xl my-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-teal-600">Contact Us</h2>
        <p className="text-lg text-gray-700 mt-3">
          We'd love to hear from you! Whether you have a question, feedback, or a recipe suggestion, feel free to reach out.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          ></textarea>
        </div>

        <div className="text-center">
          <button type="submit" className="bg-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-700 transition duration-300">
            Send Message
          </button>
        </div>
      </form>
    </div>
    <Footer/>
    </>
  );
};

export default Contact;
