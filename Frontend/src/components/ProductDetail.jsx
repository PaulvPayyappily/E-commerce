import React from 'react';

const ProductDetail = ({ product }) => {
  
  async function addToCart(id) {
  try {
    const token = localStorage.getItem('jsonwebtoken');

    const res = await fetch(`${import.meta.env.VITE_API_URL}/addtocart`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ productid: id }), 
    });

    const data = await res.json();

    if (res.ok) {
      alert("Produt added Successfully")
      console.log(data.data);
    } else {
      alert(" Failed: " + data.error);
    }

  } catch (err) {
    console.error("Add to cart error:", err);
    alert(" Error adding to cart");
  }
}

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="flex justify-center items-center">
        <img
          src={product.images[0]}
          alt={product.title}
          style={{ height: '500px' }}
          className="rounded-lg shadow-xl max-w-full h object-cover"
        />
      </div>

      <div>
        <h2 className="text-3xl font-bold text-gray-800">{product.title}</h2>
        <div className="mt-4 text-lg text-gray-600">
          <p>
            <strong>Category:</strong> {product.category}
          </p>
          <p>
            <strong>Brand:</strong> {product.brand}
          </p>
          <p>
            <strong>Discount:</strong>
            <span className="text-red-500" style={{ marginLeft: '3px' }}>
              {product.discount_percentage}%
            </span>
          </p>
          <p>
            <strong>Rating:</strong>
            <span className="text-yellow-500" style={{ marginLeft: '3px' }}>
              {product.rating} / 5
            </span>
          </p>
          <p>
            <strong>Stock Status:</strong>
            <span
              className="badge bg-green-500 text-white p-1"
              style={{ marginLeft: '3px', borderRadius: '3px' }}
            >
              {product.availability_status}
            </span>
          </p>
        </div>
        <br />

        <div className="flex items-center">
          <p style={{ fontSize: '1.2rem', marginRight: '20px' }}>
            <strong>Price:</strong>
            <span className="text-green-600 font-semibold">
              ${product.price}
            </span>
          </p>
          <button
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
         onClick={() => addToCart(product.id)} >
            Add to cart
          </button>
        </div>

        <br />
        <hr />

        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-700">Description</h4>
          <p className="text-gray-600 mt-2">{product.description}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-700">Dimensions</h4>
          <ul className="list-disc pl-5 text-gray-600">
            <li>Width: {product.dimensions.width} cm</li>
            <li>Height: {product.dimensions.height} cm</li>
            <li>Depth: {product.dimensions.depth} cm</li>
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-700">Warranty Information</h4>
          <p className="text-gray-600 mt-2">{product.warranty_information}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-700">Shipping Information</h4>
          <p className="text-gray-600 mt-2">{product.shipping_information}</p>
        </div>

        <div className="mt-6">
          <h4 className="text-xl font-semibold text-gray-700">Return Policy</h4>
          <p className="text-gray-600 mt-2">{product.return_policy}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
