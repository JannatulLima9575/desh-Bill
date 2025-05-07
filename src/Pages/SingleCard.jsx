import React from 'react';
import { Link } from 'react-router';

const SingleCard = ({ card }) => {
  const {
    id, bill_type, icon, organization, amount, ['due-date']: dueDate,} = card;

  return (
    <div className="flex w-11/12 mx-auto items-center justify-between bg-[#F9FAFB] rounded-lg p-4 my-3 shadow-sm hover:shadow-md transition-all">
      {/* Left Section: Icon & Info */}
      <div className="flex items-center gap-4">
        <img src={icon} alt={bill_type} className="w-10 h-10 object-contain" />
        <div>
          <h2 className="text-lg font-semibold capitalize">{bill_type} Bill</h2>
          <p className="text-sm text-gray-500">{organization}</p>
          <p className="text-xs text-gray-400">
            Due Date: {new Date(dueDate).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Right Section: Amount & Button */}
      <div className="text-right">
        <p className="text-xl font-bold text-indigo-600">
          ৳{Number(amount).toLocaleString('en-BD')}
        </p>
        <Link to={`/bills/${id}`}>
          <button className="mt-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded-md text-sm">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default SingleCard;