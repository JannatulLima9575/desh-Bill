import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import SingleCard from './SingleCard';

const Bills = () => {
  const data = useLoaderData();
  const [selectedType, setSelectedType] = useState("all");

  // Get unique bill types from data
  const billTypes = ["all", ...new Set(data.map(item => item.bill_type))];

  // Filtered data
  const filteredData = selectedType === "all" 
    ? data 
    : data.filter(item => item.bill_type === selectedType);

  return (
    <div className='w-11/12 mx-auto py-10'>

      {/* Dropdown Menu */}
      <div className="mb-6">
        <label className="text-sm font-semibold mr-2">Filter by Bill Type:</label>
        <select 
          className="border border-gray-300 rounded px-3 py-1"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          {billTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Filtered Cards */}
      {
        filteredData.length > 0 ? (
          filteredData.map(card => (
            <SingleCard key={card.id} card={card} />
          ))
        ) : (
          <p className="text-center text-gray-500">No bills found for this type.</p>
        )
      }
    </div>
  );
};

export default Bills;