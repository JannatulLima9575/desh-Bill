import React from "react";
import { useParams } from "react-router-dom";
import billsData from "../data/fakeData";

const BillDetails = () => {
  // const { id } = useParams();
  // const bill = billsData.find(b => b.id === parseInt(id));

  // if (!bill) return <p>Bill not found</p>;

  return (
    // <div className="w-11/12 mx-auto grid md:grid-cols-2 gap-6 py-10 items-center">
    //   <div className="flex flex-col items-center">
    //     <img src={bill.icon} alt={bill.bill_type} className="w-40 h-40" />
    //     <div className="mt-4">
    //       <img src={bill.icon} alt={bill.bill_type} className="w-10 h-10" />
    //     </div>
    //   </div>
    //   <div>
    //     <h2 className="text-2xl font-bold">{bill.organization}</h2>
    //     <p><strong>Type:</strong> {bill.bill_type}</p>
    //     <p><strong>Amount:</strong> ৳{bill.amount}</p>
    //     <p><strong>Due Date:</strong> {new Date(bill["due-date"]).toLocaleDateString()}</p>
    //     <button className="btn btn-success mt-4">Pay Bill</button>
    //   </div>
    // </div>
    <h1>hello</h1>
  );
};

export default BillDetails;