import React from 'react';
import { useLoaderData } from 'react-router';
import SingleCard from './SingleCard';

const Bills = () => {
  const data = useLoaderData();
  console.log(data);
  
  return (
    <div className='w-11/12 mx-auto py-22'>
      {
        data.map(card => (
          <SingleCard key={card.id} card={card} />
        ))
      }
    </div>
  );
};

export default Bills;