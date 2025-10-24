
import React, { useEffect } from 'react';
import { Cocktail } from '../types';
import { CloseIcon } from './Icons';

interface CocktailModalProps {
  cocktail: Cocktail;
  onClose: () => void;
}

const CocktailModal: React.FC<CocktailModalProps> = ({ cocktail, onClose }) => {

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const renderSection = (title: string, content?: string) => {
    if (!content) return null;
    return (
      <div className="mb-6">
        <h3 className="text-xl font-bold text-amber-300 mb-2 border-b border-gray-600 pb-1">{title}</h3>
        <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{content}</p>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-gray-700 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors p-1 rounded-full bg-gray-700 hover:bg-gray-600"
          aria-label="Close modal"
        >
          <CloseIcon className="h-6 w-6" />
        </button>

        <div className="p-8">
            <header className="mb-6 text-center">
                <h2 className="text-4xl font-extrabold text-white mb-1">{cocktail.name}</h2>
                <p className="text-md text-amber-400">{cocktail.era}</p>
            </header>
            
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-amber-300 mb-2 border-b border-gray-600 pb-1">Ingredients</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-1">
                            {cocktail.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                        </ul>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-amber-300 mb-2 border-b border-gray-600 pb-1">Preparation</h3>
                        <p className="text-gray-300">{cocktail.preparation}</p>
                    </div>
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-amber-300 mb-2 border-b border-gray-600 pb-1">Presentation</h3>
                        <p className="text-gray-300">{cocktail.presentation}</p>
                    </div>
                </div>
                 <div>
                    {renderSection('History', cocktail.history)}
                    {renderSection('Preparations & Variations', cocktail.preparationsAndVariations)}
                    {renderSection('Bartender Comments', cocktail.bartenderComments)}
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CocktailModal;
