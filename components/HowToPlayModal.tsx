
import React, { useEffect } from 'react';
import { CloseIcon } from './Icons';

interface HowToPlayModalProps {
  onClose: () => void;
}

const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose }) => {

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

  const renderSection = (title: string, children: React.ReactNode) => (
      <div className="mb-6">
        <h3 className="text-xl font-bold text-amber-300 mb-2 border-b border-gray-600 pb-1">{title}</h3>
        <div className="text-gray-300 space-y-2 leading-relaxed">{children}</div>
      </div>
  );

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
                <h2 className="text-4xl font-extrabold text-white mb-1">How to Play</h2>
                <p className="text-md text-amber-400">A guide to the app's features</p>
            </header>
            
            {renderSection('Cocktail Catalog', 
                <p>Browse the full collection of cocktails. Use the search bar to find a specific cocktail or ingredient, and filter by historical era to narrow your results. Click on any cocktail to see its full details, including recipe, history, and variations.</p>
            )}

            {renderSection('Test Your Skills (Game Mode)', 
                <>
                    <h4 className="font-semibold text-gray-100">Easy</h4>
                    <p>Identify the primary base spirit of a given cocktail from four options. A quick test of your fundamental knowledge.</p>
                    <h4 className="font-semibold text-gray-100 mt-2">Intermediate</h4>
                    <p>Fill in the blanks for a cocktail recipe. You'll be given the ingredient list with key amounts or names missing. Test your memory for details.</p>
                    <h4 className="font-semibold text-gray-100 mt-2">Advanced</h4>
                    <p>Recall the entire recipe from scratch! You'll be given a cocktail name and must provide all ingredients and their exact quantities. The ultimate test for a master mixologist.</p>
                </>
            )}
            
            {renderSection('Flashcard Mode', 
                <>
                    <p>A dedicated study tool to help you memorize cocktails. Click a card to flip it over.</p>
                    <ul className="list-disc list-inside pl-4">
                        <li><strong>Recipe Deck:</strong> Focuses on the practical side: ingredients, preparation steps, and presentation.</li>
                        <li><strong>History Deck:</strong> Covers the stories behind the drinks: history, common variations, and bartender commentary.</li>
                    </ul>
                    <p>Use the 'Mark as Learned' feature to track your progress and focus on cards you haven't mastered. You can reset your progress at any time.</p>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default HowToPlayModal;
