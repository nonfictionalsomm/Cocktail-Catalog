
import React, { useState, useCallback } from 'react';
import MainMenu from './screens/MainMenu';
import Catalog from './screens/Compendium';
import GameMenu from './screens/GameMenu';
import GameScreen from './screens/GameScreen';
import FlashcardMenu from './screens/FlashcardMenu';
import FlashcardScreen from './screens/FlashcardScreen';
import HowToPlayModal from './components/HowToPlayModal';
import { GameDifficulty, FlashcardDeckType } from './game/types';

export type Screen = 'main_menu' | 'catalog' | 'game_menu' | 'game_screen' | 'flashcard_menu' | 'flashcard_screen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('main_menu');
  const [gameDifficulty, setGameDifficulty] = useState<GameDifficulty | null>(null);
  const [flashcardDeck, setFlashcardDeck] = useState<FlashcardDeckType | null>(null);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const handleStartGame = useCallback((difficulty: GameDifficulty) => {
    setGameDifficulty(difficulty);
    setScreen('game_screen');
  }, []);

  const handleStartFlashcards = useCallback((deck: FlashcardDeckType) => {
    setFlashcardDeck(deck);
    setScreen('flashcard_screen');
  }, []);

  const navigateTo = useCallback((targetScreen: Screen) => {
    setScreen(targetScreen);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case 'catalog':
        return <Catalog onExit={() => navigateTo('main_menu')} />;
      case 'game_menu':
        return <GameMenu 
                  onStartGame={handleStartGame} 
                  onExit={() => navigateTo('main_menu')} 
                />;
      case 'game_screen':
        if (gameDifficulty) {
          return <GameScreen difficulty={gameDifficulty} onExit={() => navigateTo('game_menu')} />;
        }
        return <GameMenu onStartGame={handleStartGame} onExit={() => navigateTo('main_menu')} />;
      case 'flashcard_menu':
        return <FlashcardMenu onSelectDeck={handleStartFlashcards} onExit={() => navigateTo('main_menu')} />;
      case 'flashcard_screen':
        if (flashcardDeck) {
            return <FlashcardScreen deckType={flashcardDeck} onExit={() => navigateTo('flashcard_menu')} />;
        }
        return <FlashcardMenu onSelectDeck={handleStartFlashcards} onExit={() => navigateTo('main_menu')} />;
      case 'main_menu':
      default:
        return <MainMenu 
          onNavigate={navigateTo} 
          onShowHowToPlay={() => setShowHowToPlay(true)} 
        />;
    }
  };

  return (
     <div className="min-h-screen bg-gray-900 text-gray-100 font-serif">
      {renderScreen()}
      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
    </div>
  );
};

export default App;