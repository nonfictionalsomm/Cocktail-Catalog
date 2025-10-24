
import React from 'react';
import { Era } from '../types';

interface EraFilterProps {
  activeEra: Era;
  setActiveEra: (era: Era) => void;
}

const EraFilter: React.FC<EraFilterProps> = ({ activeEra, setActiveEra }) => {
  const eras = Object.values(Era);

  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-4">
      {eras.map(era => (
        <button
          key={era}
          onClick={() => setActiveEra(era)}
          className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
            activeEra === era
              ? 'bg-amber-400 text-gray-900 shadow-lg shadow-amber-400/20'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          {era}
        </button>
      ))}
    </div>
  );
};

export default EraFilter;
