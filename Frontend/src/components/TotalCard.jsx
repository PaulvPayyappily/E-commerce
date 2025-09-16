import React, { useEffect, useState } from "react";

const TotalCard = ({ items }) => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (items && items.length > 0) {
      const totalAmount = items.reduce((sum, item) =>
          sum + parseFloat(item.price) * parseFloat(item.quantity), 0
      );
      setTotal(totalAmount);
    }
  }, [items]);

  return (
    <div className="flex flex-col gap-4 w-full bg-gray-900 text-white rounded-lg p-6 shadow-lg border border-gray-700">
      <h2 className="text-lg font-semibold text-blue-400 mb-2">
        Order Summary
      </h2>

      <div className="grid grid-cols-3 text-sm font-semibold  pb-2">
        <span>Product</span>
        <span className="text-center">Quantity</span>
        <span className="text-right">Amount</span>
      </div>

      {items &&
        items.map(item => (
          <div
            key={item.id}
            className="grid grid-cols-3 text-sm py-1 "
          >
            <span>{item.title}</span>
            <span className="text-center">{item.quantity}</span>
            <span className="text-right">
              ${(parseFloat(item.price) * parseFloat(item.quantity)).toFixed(2)}
            </span>
          </div>
        ))}


      <div className="flex justify-between font-bold text-lg border-t border-gray-700 pt-2">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <div className="flex justify-end mt-4">
        <a
          href="#"
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white 
                     bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 
                     focus:ring-2 focus:ring-blue-400 transform transition-transform duration-300 hover:scale-105"
        >
          Place Order
          <svg
            className="w-4 h-4 ms-2"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default TotalCard;
