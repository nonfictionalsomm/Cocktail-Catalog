import React from 'react';
import { Cocktail } from '../types';
import { getGlasswareIcon } from './GlasswareIcons';

interface CocktailCardProps {
  cocktail: Cocktail;
  onSelect: (cocktail: Cocktail) => void;
}

const CocktailCard: React.FC<CocktailCardProps> = ({ cocktail, onSelect }) => {
  const GlassIcon = getGlasswareIcon(cocktail);

  return (
    <button
      onClick={() => onSelect(cocktail)}
      className="bg-gray-800 rounded-lg p-4 text-center group border border-gray-700 hover:border-amber-400 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-gray-900"
      aria-label={`View details for ${cocktail.name}`}
    >
      <div className="flex justify-center items-center mb-3 h-12">
        <GlassIcon className="h-12 w-12 text-gray-600 group-hover:text-amber-400 transition-colors duration-300" />
      </div>
      <h3 className="font-semibold text-lg text-gray-200 group-hover:text-white transition-colors duration-300 truncate">
        {cocktail.name}
      </h3>
       <p className="text-xs text-gray-500 mt-1">{cocktail.era}</p>
    </button>
  );
};

export default CocktailCard;