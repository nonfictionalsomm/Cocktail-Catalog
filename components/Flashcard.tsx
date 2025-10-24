import React from 'react';
import { Cocktail, FlashcardDeckType } from '../game/types';

interface FlashcardProps {
    cocktail: Cocktail;
    deckType: FlashcardDeckType;
    isFlipped: boolean;
    onFlip: () => void;
}

const renderSection = (title: string, content: string | string[] | undefined) => {
    if (!content) return null;
    return (
        <div className="mb-4">
            <h3 className="text-lg font-bold text-amber-300 mb-2 border-b border-gray-600 pb-1">{title}</h3>
            {Array.isArray(content) ? (
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm">
                    {content.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            ) : (
                <p className="text-gray-300 whitespace-pre-wrap leading-relaxed text-sm">{content}</p>
            )}
        </div>
    );
};

const Flashcard: React.FC<FlashcardProps> = ({ cocktail, deckType, isFlipped, onFlip }) => {
    const renderBackContent = () => {
        if (deckType === 'recipe') {
            return (
                <>
                    {renderSection('Ingredients', cocktail.ingredients)}
                    {renderSection('Preparation', cocktail.preparation)}
                    {renderSection('Presentation', cocktail.presentation)}
                </>
            );
        } else {
            return (
                <>
                    {renderSection('History', cocktail.history)}
                    {renderSection('Preparations & Variations', cocktail.preparationsAndVariations)}
                    {renderSection('Bartender Comments', cocktail.bartenderComments)}
                </>
            );
        }
    };

    return (
        <div className="flashcard-scene h-full w-full" onClick={onFlip}>
            <div className={`flashcard ${isFlipped ? 'is-flipped' : ''}`}>
                <div className="flashcard-face flashcard-face--front bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <h2 className="text-4xl font-bold text-center text-white">{cocktail.name}</h2>
                    <p className="text-amber-400 mt-2">{cocktail.era}</p>
                    <p className="text-gray-500 mt-8 text-sm">Click to flip</p>
                </div>
                <div className="flashcard-face flashcard-face--back bg-gray-800 rounded-lg p-6 border border-gray-700 overflow-y-auto">
                   <div className="w-full">
                     <h2 className="text-2xl font-bold text-center text-white mb-4">{cocktail.name}</h2>
                     {renderBackContent()}
                   </div>
                </div>
            </div>
        </div>
    );
};

export default Flashcard;
