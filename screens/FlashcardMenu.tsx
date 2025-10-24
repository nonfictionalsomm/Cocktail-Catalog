
import React from 'react';
import { FlashcardDeckType } from '../game/types';

interface FlashcardMenuProps {
    onSelectDeck: (deck: FlashcardDeckType) => void;
    onExit: () => void;
}

const FlashcardMenu: React.FC<FlashcardMenuProps> = ({ onSelectDeck, onExit }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <header className="text-center mb-12">
                <h1 className="text-5xl md:text-6xl font-bold tracking-wider text-white mb-4" style={{ fontFamily: "'Garamond', serif" }}>
                    Flashcard Mode
                </h1>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Select a deck to begin your studies.
                </p>
            </header>

            <div className="space-y-6 w-full max-w-md">
                <button
                    onClick={() => onSelectDeck('recipe')}
                    className="w-full text-left p-6 bg-gray-800 border border-gray-700 rounded-lg transition-all duration-300 transform hover:scale-105 hover:border-amber-400 shadow-lg"
                >
                    <h2 className="text-2xl text-white font-bold">Recipe Deck</h2>
                    <p className="text-gray-400 mt-1">Study Ingredients, Preparation, and Presentation.</p>
                </button>
                <button
                    onClick={() => onSelectDeck('history')}
                    className="w-full text-left p-6 bg-gray-800 border border-gray-700 rounded-lg transition-all duration-300 transform hover:scale-105 hover:border-amber-400 shadow-lg"
                >
                    <h2 className="text-2xl text-white font-bold">History Deck</h2>
                    <p className="text-gray-400 mt-1">Study History, Variations, and Bartender Comments.</p>
                </button>
            </div>

            <button 
                onClick={onExit}
                className="mt-12 px-6 py-2 bg-gray-700 text-gray-300 font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-gray-600"
            >
                Back to Main Menu
            </button>
        </div>
    );
};

export default FlashcardMenu;