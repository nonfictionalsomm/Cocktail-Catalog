
import React, { useState, useMemo, useCallback } from 'react';
import { cocktails } from '../data/cocktails';
import { Cocktail, Era } from '../types';
import SearchBar from '../components/SearchBar';
import EraFilter from '../components/EraFilter';
import CocktailGrid from '../components/CocktailGrid';
import CocktailModal from '../components/CocktailModal';

interface CatalogProps {
  onExit: () => void;
}

const Catalog: React.FC<CatalogProps> = ({ onExit }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeEra, setActiveEra] = useState<Era>(Era.ALL);
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);

  const filteredCocktails = useMemo(() => {
    return cocktails
      .filter(cocktail => {
        if (activeEra === Era.ALL) return true;
        return cocktail.era === activeEra;
      })
      .filter(cocktail => {
        const term = searchTerm.toLowerCase();
        if (term === '') return true;
        return (
          cocktail.name.toLowerCase().includes(term) ||
          cocktail.ingredients.some(ing => ing.toLowerCase().includes(term))
        );
      });
  }, [searchTerm, activeEra]);

  const handleSelectCocktail = useCallback((cocktail: Cocktail) => {
    setSelectedCocktail(cocktail);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedCocktail(null);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 bg-gray-900/80 backdrop-blur-sm py-4 border-b border-gray-800">
        <div className="container mx-auto px-4 flex justify-between items-center">
            <h1 className="text-3xl font-bold tracking-wider text-white" style={{ fontFamily: "'Garamond', serif" }}>
                Cocktail Catalog
            </h1>
            <button 
                onClick={onExit}
                className="px-6 py-2 bg-gray-700 text-gray-300 font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-gray-600"
            >
                Main Menu
            </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6 mb-8">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <EraFilter activeEra={activeEra} setActiveEra={setActiveEra} />
        </div>

        <CocktailGrid cocktails={filteredCocktails} onSelectCocktail={handleSelectCocktail} />

        {filteredCocktails.length === 0 && (
            <div className="text-center py-16 text-gray-500">
                <p className="text-2xl">No cocktails found.</p>
                <p>Try adjusting your search or filter.</p>
            </div>
        )}
      </main>

      {selectedCocktail && (
        <CocktailModal cocktail={selectedCocktail} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default Catalog;