import React from 'react';
import { useParams, useLoaderData } from 'react-router-dom';

const BillDetails = () => {
  const { id } = useParams(); 
  const data = useLoaderData();

  const bill = data.find(item => item.id === parseInt(id));

  return (
    <div className="w-11/12 max-w-5xl mx-auto py-10">
      {bill ? (
        <div className="bg-white rounded-lg p-6 shadow-md flex flex-col md:flex-row gap-6 items-center justify-between">
          
          {/* Left Column: Logo + Icon */}
          <div className="md:w-1/2 flex flex-col items-center justify-center">
            <img
              src={bill.logo || bill.icon}
              alt={bill.organization}
              className="w-48 h-auto object-contain mb-4"
            />
            <img
              src={bill.icon}
              alt={bill.bill_type}
              className="w-12 h-12 object-contain"
            />
          </div>

          {/* Right Column: Info */}
          <div className="md:w-1/2 flex flex-col justify-center gap-2 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800">{bill.organization}</h2>
            <p className="text-lg text-gray-600 capitalize">{bill.bill_type} Bill</p>
            <p className="text-md text-gray-500">
              Amount: <span className="font-semibold text-indigo-600">{bill.amount} BDT</span>
            </p>
            <p className="text-sm text-gray-400">
              Due Date: {new Date(bill['due-date']).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>

            <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md text-sm font-semibold w-full md:w-auto">
              Pay Bill
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-red-500">Bill not found</p>
      )}
    </div>
  );
};

export default BillDetails;