
import React from 'react';
import { Screen } from '../App';

interface MainMenuProps {
  onNavigate: (screen: 'catalog' | 'game_menu' | 'flashcard_menu') => void;
  onShowHowToPlay: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onNavigate, onShowHowToPlay }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
             <header className="text-center mb-12">
                <h1 className="text-5xl md:text-7xl font-bold tracking-wider text-white mb-4" style={{ fontFamily: "'Garamond', serif" }}>
                    Cocktail Catalog
                </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Explore, study, and test your mixology knowledge.
              </p>
            </header>
            <div className="space-y-4 w-full max-w-sm">
                <button 
                    onClick={() => onNavigate('catalog')}
                    className="w-full text-center px-8 py-4 bg-gray-800 border border-gray-700 text-xl text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-amber-400 hover:text-gray-900 hover:border-amber-400 shadow-lg"
                >
                    View Cocktail Catalog
                </button>
                <button 
                    onClick={() => onNavigate('game_menu')}
                    className="w-full text-center px-8 py-4 bg-gray-800 border border-gray-700 text-xl text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-amber-400 hover:text-gray-900 hover:border-amber-400 shadow-lg"
                >
                    Test Your Skills
                </button>
                 <button 
                    onClick={() => onNavigate('flashcard_menu')}
                    className="w-full text-center px-8 py-4 bg-gray-800 border border-gray-700 text-xl text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-amber-400 hover:text-gray-900 hover:border-amber-400 shadow-lg"
                 >
                    Flashcard Mode
                </button>
                 <button 
                    onClick={onShowHowToPlay}
                    className="w-full mt-4 text-center px-8 py-3 bg-gray-700/50 text-base text-gray-300 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-700"
                 >
                    How to Play
                </button>
            </div>
        </div>
    );
};

export default MainMenu;