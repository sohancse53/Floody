import React, { useState } from 'react';
import GameCard from './GameCard';

const PopularGames = ({ disasters }) => {
  const [filterType, setFilterType] = useState('All');

  // Filter disasters based on selected type
  const filteredDisasters =
    filterType === 'All'
      ? disasters
      : disasters.filter((d) => d.type === filterType);

  return (
    <div className=''>
      <h1 className='text-4xl font-semibold text-center my-5'>Disasters</h1>

      {/* Filter Buttons */}
      <div className='flex justify-center gap-4 mb-6'>
        {['All', 'Cyclone', 'Flood'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-full font-medium ${
              filterType === type
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Disaster Cards */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        {filteredDisasters.map((disaster) => (
          <GameCard key={disaster.id} disaster={disaster} />
        ))}
      </div>
    </div>
  );
};

export default PopularGames;
