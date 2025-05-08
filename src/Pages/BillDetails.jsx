import React, { useContext, useState } from 'react';
import { AuthContext } from "../Provider/AuthProvider";
import { useParams, useLoaderData } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const BillDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const bill = data.find(item => item.id === parseInt(id));
  const [isPaid, setIsPaid] = useState(false);
  const { balance, setBalance } = useContext(AuthContext); 

  const handlePayBill = () => {
    if (isPaid) {
      alert("This bill is already paid!");
      return;
    }

    if (balance < bill.amount) {
      toast.error("❌ Insufficient balance!", {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }

    setBalance(prev => prev - bill.amount);
    setIsPaid(true);
    toast.success("✅ Payment successful!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  if (!bill) return <p className="text-center mt-10 text-red-500">Bill not found</p>;

  return (
    <div className="min-h-10 mt-24 flex items-center justify-center">
      <ToastContainer />
      <div className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 max-w-3xl">
        
        <div className="p-6 border-b-2 border-gray-200 md:border-b-0 md:border-r-2">
          <img src={bill.icon} alt={bill.organization} className="w-40 h-auto" />
        </div>

        <div className="p-6 text-center md:text-left">
          <h2 className="text-xl md:text-2xl font-bold">{bill.organization}</h2>
          <p className="italic text-gray-600 mb-2">{bill.bill_type} Bill</p>
          <p className="text-sm text-gray-500 mb-1">
            Due Date: <span className="font-medium">
              {new Date(bill['due-date']).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </p>
          <p className="text-lg font-bold text-black mb-4">
            Amount: <span className="text-black">{bill.amount}</span> <span className="font-bold">BDT</span>
          </p>

          {isPaid ? (
            <p className="text-green-600 font-semibold">✅ Bill Paid</p>
          ) : (
            <button
              onClick={handlePayBill}
              disabled={isPaid}
              className={`px-4 py-1 text-white rounded-sm text-sm transition-all duration-200 ease-in-out ${
                isPaid ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              Pay Bill
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BillDetails;