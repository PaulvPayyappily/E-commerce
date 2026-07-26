import React,{useState} from "react";
import logo from '../assets/logo.png';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '',phone_number:'', password: '' });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    if (form.password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

    const res = await fetch(`${import.meta.env.VITE_API_URL}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log(data);

    if (res.status === 200) {

    alert("Account created successfully");
    navigate('/signin');

  } else {
    
    alert(data.error || "Signup failed");
    console.log(data.error)
    navigate('/signin');
  }
  };

  return (
    <section className="bg-gradient-to-br from-black to-blue-800 min-h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex items-center justify-center text-white p-10">
        <div className="max-w-md">
            <img src={logo} className="h-20 w-40 mb-5" alt="Logo" />
    <h1 className="text-3xl font-extrabold mb-4">Welcome to E-commerce site</h1>
    <p className="text-lg text-gray-300">
      Discover everything you need — from electronics and fashion to home
      essentials and more. Tjis is your one-stop shop for quality products at unbeatable prices.
    </p>
    <ul className="mt-6 space-y-2 text-sm text-gray-400">
      <li>-- Trusted by thousands of customers</li>
      <li>-- Fast delivery nationwide</li>
      <li>-- Secure checkout & easy returns</li>
    </ul>
  </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center  p-3">
        <div className="w-full max-w-md">
        
          <div className="bg-white rounded-lg shadow dark:border dark:bg-gray-800 dark:border-gray-700 p-6">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white mb-6">
              Create an account
            </h1>
            <form className="space-y-4" action="#" onSubmit={handleSubmit}>
  <div>
    <label
      htmlFor="name"
      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    >
      Your Name
    </label>
    <input
      type="text"
      name="name"
      id="name"
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      placeholder="John Doe"
      required
      onChange={(e) => setForm({ ...form, name: e.target.value })}
    />
  </div>
  <div>
    <label
      htmlFor="email"
      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    >
      Your Email
    </label>
    <input
      type="email"
      name="email"
      id="email"
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      placeholder="name@company.com"
      required
      onChange={(e)=>setForm({...form,email:e.target.value })}
    />
  </div>

  <div>
    <label
      htmlFor="phone"
      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    >
      Phone Number
    </label>
    <input
      type="tel"
      name="phone"
      id="phone"
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      placeholder="+91"
      required
      onChange={(e) => setForm({...form,phone_number:e.target.value})}
    />
  </div>

  <div>
    <label
      htmlFor="password"
      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    >
      Password
    </label>
    <input
      type="password"
      name="password"
      id="password"
      placeholder="••••••••"
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      required
      onChange={(e)=>setForm({...form,password:e.target.value })}
    />
  </div>

  <div>
    <label
      htmlFor="confirm-password"
      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    >
      Confirm Password
    </label>
    <input
      type="password"
      name="confirm-password"
      id="confirm-password"
      placeholder="••••••••"
      className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
      required
      onChange={(e) => setConfirmPassword(e.target.value)}
    />
  </div>

  <div className="flex items-start">
    <input
      id="terms"
      type="checkbox"
      className="w-4 h-4 border border-gray-300 rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600"
      required
    />
    <label
      htmlFor="terms"
      className="ml-2 text-sm font-light text-gray-500 dark:text-gray-300"
    >
      I accept the{" "}
      <a
        href="#"
        className="font-medium text-primary-600 hover:underline dark:text-primary-500"
      >
        Terms and Conditions
      </a>
    </label>
  </div>

  <button
    type="submit"
    className="w-full text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
    disabled={loading}
  >
    Create an account
  </button>

  <button
    type="button"
    className="w-full flex items-center justify-center space-x-2 mt-2 border border-gray-300 dark:border-gray-600 rounded-lg px-5 py-2.5 text-sm text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
  >
    <img
      src="https://www.svgrepo.com/show/475656/google-color.svg"
      alt="Google"
      className="w-5 h-5"
    />
    <span>Continue with Google</span>
  </button>

  <p className="text-sm font-light text-gray-500 dark:text-gray-400 mt-4">
    Already have an account?{" "}
    <Link
      to="/signin"
      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
    >
      Login here
    </Link>
  </p>
</form>

          </div>
        </div>
      </div>
    </section>
  );
}
