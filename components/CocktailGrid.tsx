
import React from 'react';
import { Cocktail } from '../types';
import CocktailCard from './CocktailCard';

interface CocktailGridProps {
  cocktails: Cocktail[];
  onSelectCocktail: (cocktail: Cocktail) => void;
}

const CocktailGrid: React.FC<CocktailGridProps> = ({ cocktails, onSelectCocktail }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {cocktails.map(cocktail => (
        <CocktailCard key={cocktail.name} cocktail={cocktail} onSelect={onSelectCocktail} />
      ))}
    </div>
  );
};

export default CocktailGrid;
