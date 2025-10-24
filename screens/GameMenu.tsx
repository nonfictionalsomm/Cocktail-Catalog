
import React from 'react';
import { GameDifficulty } from '../game/types';

interface GameMenuProps {
    onStartGame: (difficulty: GameDifficulty) => void;
    onExit: () => void;
}

const GameMenu: React.FC<GameMenuProps> = ({ onStartGame, onExit }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
             <header className="text-center mb-12">
                <h1 className="text-5xl md:text-6xl font-bold tracking-wider text-white mb-4" style={{ fontFamily: "'Garamond', serif" }}>
                    Test Your Skills
                </h1>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Select a difficulty to begin the quiz.
                </p>
            </header>

            <div className="space-y-6 w-full max-w-sm">
                 <h2 className="text-center text-2xl text-amber-400 font-semibold tracking-wide">Select Difficulty</h2>
                {(Object.values(GameDifficulty)).map(difficulty => (
                     <button
                        key={difficulty}
                        onClick={() => onStartGame(difficulty)}
                        className="w-full text-center px-8 py-4 bg-gray-800 border border-gray-700 text-xl text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-amber-400 hover:text-gray-900 hover:border-amber-400 shadow-lg"
                    >
                        {difficulty}
                    </button>
                ))}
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

export default GameMenu;