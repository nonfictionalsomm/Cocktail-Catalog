import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { cocktails } from '../data/cocktails';
import { FlashcardDeckType, Cocktail } from '../game/types';
import Flashcard from '../components/Flashcard';
import { LeftArrowIcon, RightArrowIcon, ResetIcon, CheckIcon } from '../components/Icons';

interface FlashcardScreenProps {
    deckType: FlashcardDeckType;
    onExit: () => void;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const FlashcardScreen: React.FC<FlashcardScreenProps> = ({ deckType, onExit }) => {
    const LOCAL_STORAGE_KEY = `flashcard-learned-${deckType}`;

    const [allCards] = useState<Cocktail[]>(() => shuffleArray(cocktails));
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [learnedCards, setLearnedCards] = useState<Set<string>>(() => {
        try {
            const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
            return item ? new Set(JSON.parse(item)) : new Set();
        } catch (error) {
            return new Set();
        }
    });
    const [showOnlyUnlearned, setShowOnlyUnlearned] = useState(false);
    const [touchStartX, setTouchStartX] = useState<number | null>(null);

    useEffect(() => {
        try {
            window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(learnedCards)));
        } catch (error) {
            console.error("Failed to save learned cards to local storage:", error);
        }
    }, [learnedCards, LOCAL_STORAGE_KEY]);
    
    const displayedDeck = useMemo(() => {
        if (showOnlyUnlearned) {
            return allCards.filter(cocktail => !learnedCards.has(cocktail.name));
        }
        return allCards;
    }, [allCards, learnedCards, showOnlyUnlearned]);

    useEffect(() => {
        setCurrentIndex(0);
        setIsFlipped(false);
    }, [showOnlyUnlearned]);

    const currentCocktail = displayedDeck[currentIndex];

    const goToNext = useCallback(() => {
        if (displayedDeck.length > 0) {
            setIsFlipped(false);
            setTimeout(() => {
                setCurrentIndex(prev => (prev + 1) % displayedDeck.length);
            }, 150);
        }
    }, [displayedDeck.length]);

    const goToPrev = useCallback(() => {
        if (displayedDeck.length > 0) {
            setIsFlipped(false);
            setTimeout(() => {
                setCurrentIndex(prev => (prev - 1 + displayedDeck.length) % displayedDeck.length);
            }, 150);
        }
    }, [displayedDeck.length]);

    const toggleLearned = useCallback(() => {
        if (!currentCocktail) return;
        const newLearned = new Set(learnedCards);
        if (newLearned.has(currentCocktail.name)) {
            newLearned.delete(currentCocktail.name);
        } else {
            newLearned.add(currentCocktail.name);
        }
        setLearnedCards(newLearned);
    }, [currentCocktail, learnedCards]);

    const resetDeck = useCallback(() => {
        if (window.confirm("Are you sure you want to reset the deck? All 'learned' cards will be cleared.")) {
            setLearnedCards(new Set());
        }
    }, []);

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchStartX(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX === null) return;

        const touchEndX = e.changedTouches[0].clientX;
        const distance = touchEndX - touchStartX;
        const minSwipeDistance = 50;

        if (distance > minSwipeDistance) {
            goToPrev();
        } else if (distance < -minSwipeDistance) {
            goToNext();
        }
        
        setTouchStartX(null);
    };
    
    const deckName = deckType.charAt(0).toUpperCase() + deckType.slice(1);
    const isCurrentLearned = currentCocktail && learnedCards.has(currentCocktail.name);

    return (
        <div className="container mx-auto p-4 md:p-8 flex flex-col h-[calc(100vh-100px)] landscape-container">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-4 landscape-hidden">
                <div>
                    <h1 className="text-3xl font-bold text-amber-400">{deckName} Deck</h1>
                    <p className="text-gray-400">Cards learned: {learnedCards.size} of {allCards.length}</p>
                </div>
                <div className="flex items-center gap-4">
                     <button onClick={resetDeck} className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-300 font-semibold rounded-full hover:bg-red-500 hover:text-white transition-colors">
                        <ResetIcon className="w-5 h-5"/> Reset Deck
                    </button>
                    <button onClick={onExit} className="px-4 py-2 bg-gray-700 text-gray-300 font-semibold rounded-full hover:bg-gray-600 transition-colors">
                        Exit
                    </button>
                </div>
            </div>
             <div className="flex items-center justify-center my-4 landscape-hidden">
                <label className="flex items-center cursor-pointer">
                    <div className="relative">
                        <input type="checkbox" className="sr-only" checked={showOnlyUnlearned} onChange={() => setShowOnlyUnlearned(!showOnlyUnlearned)} />
                        <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                        <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${showOnlyUnlearned ? 'transform translate-x-6 bg-amber-400' : ''}`}></div>
                    </div>
                    <div className="ml-3 text-gray-300 font-medium">
                        Show Only Unlearned Cards
                    </div>
                </label>
            </div>

            <div 
                className="flex-grow flex flex-col items-center justify-center w-full max-w-2xl mx-auto landscape-flashcard-wrapper"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {displayedDeck.length > 0 ? (
                    <div className="w-full h-full max-h-[500px]">
                      <Flashcard 
                          cocktail={currentCocktail}
                          deckType={deckType}
                          isFlipped={isFlipped}
                          onFlip={() => setIsFlipped(!isFlipped)}
                      />
                    </div>
                ) : (
                    <div className="text-center">
                        <h2 className="text-3xl text-white font-bold">Congratulations!</h2>
                        <p className="text-gray-400 mt-2">You've learned all the cards in this deck.</p>
                        <button onClick={resetDeck} className="mt-6 flex items-center gap-2 mx-auto px-6 py-3 bg-amber-400 text-gray-900 font-bold rounded-full transition-all duration-300 transform hover:scale-105">
                            <ResetIcon className="w-5 h-5"/> Study Again
                        </button>
                    </div>
                )}
            </div>
            
            {displayedDeck.length > 0 && (
                <div className="flex flex-col items-center justify-center gap-4 mt-6 landscape-controls-wrapper">
                     <p className="text-gray-500 landscape-hidden">Card {currentIndex + 1} of {displayedDeck.length}</p>
                    <div className="flex items-center justify-center gap-4 w-full max-w-lg">
                        <button onClick={goToPrev} aria-label="Previous Card" className="p-3 bg-gray-700 rounded-full hover:bg-amber-400 hover:text-gray-900 transition-colors landscape-hidden"><LeftArrowIcon className="w-6 h-6"/></button>
                        <button onClick={toggleLearned} className={`flex-grow px-6 py-3 font-bold rounded-lg transition-colors flex items-center justify-center gap-2 ${isCurrentLearned ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-600 text-gray-200 hover:bg-gray-500'}`}>
                           <CheckIcon className="w-6 h-6"/> {isCurrentLearned ? 'Learned' : 'Mark as Learned'}
                        </button>
                        <button onClick={goToNext} aria-label="Next Card" className="p-3 bg-gray-700 rounded-full hover:bg-amber-400 hover:text-gray-900 transition-colors landscape-hidden"><RightArrowIcon className="w-6 h-6"/></button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FlashcardScreen;