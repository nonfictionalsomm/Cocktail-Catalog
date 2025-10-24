
import React, { useState, useEffect, useMemo } from 'react';
import { GameQuestion, BaseSpiritQuestion, IntermediateQuestion, AdvancedQuestion, FillInTheBlankIngredient } from '../game/types';

// Easy Mode Question UI
interface EasyQuestionUIProps {
  question: BaseSpiritQuestion;
  onSubmit: (answer: string) => void;
}
export const EasyQuestionUI: React.FC<EasyQuestionUIProps> = ({ question, onSubmit }) => (
  <div>
    <h2 className="text-2xl mb-6 text-center text-gray-300">What is the base spirit of the <span className="font-bold text-white">{question.cocktail.name}</span>?</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {question.options.map(option => (
        <button key={option} onClick={() => onSubmit(option)} className="p-4 bg-gray-700 rounded-lg hover:bg-amber-400 hover:text-gray-900 transition-colors duration-200 font-semibold">
          {option}
        </button>
      ))}
    </div>
  </div>
);

// Intermediate Mode Question UI
interface IntermediateQuestionUIProps {
  question: IntermediateQuestion;
  onSubmit: (answers: string[]) => void;
}
export const IntermediateQuestionUI: React.FC<IntermediateQuestionUIProps> = ({ question, onSubmit }) => {
    const [answers, setAnswers] = useState<string[]>([]);
    
    const blankCount = useMemo(() => {
        return question.ingredients.reduce((acc, ing) => acc + ing.parts.filter(p => p.isBlank).length, 0);
    }, [question.ingredients]);

    useEffect(() => {
        setAnswers(Array(blankCount).fill(''));
    }, [question]);

    const handleInputChange = (index: number, value: string) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
    };

    let blankIndex = -1;
    return (
        <div>
            <h2 className="text-2xl mb-6 text-center text-gray-300">Complete the recipe for the <span className="font-bold text-white">{question.cocktail.name}</span>:</h2>
            <div className="space-y-3 font-mono text-lg mb-6">
                {question.ingredients.map((ing, i) => (
                    <div key={i} className="flex items-center flex-wrap gap-x-2">
                        {ing.parts.map((part, j) => {
                            if (part.isBlank) {
                                blankIndex++;
                                const currentIndex = blankIndex;
                                return (
                                    <input
                                        key={`${i}-${j}`}
                                        type="text"
                                        value={answers[currentIndex] || ''}
                                        onChange={(e) => handleInputChange(currentIndex, e.target.value)}
                                        className="bg-gray-900 border-b-2 border-gray-600 focus:border-amber-400 outline-none text-amber-300 p-1 rounded-sm w-32"
                                        placeholder="_______"
                                    />
                                );
                            }
                            return <span key={`${i}-${j}`}>{part.value}</span>;
                        })}
                    </div>
                ))}
            </div>
            <button onClick={() => onSubmit(answers)} className="w-full mt-4 p-3 bg-amber-400 text-gray-900 font-bold rounded-lg hover:bg-amber-500 transition-colors">
                Submit Answer
            </button>
        </div>
    );
};

// Advanced Mode Question UI
interface AdvancedQuestionUIProps {
  question: AdvancedQuestion;
  onSubmit: (answers: { quantity: string, name: string }[]) => void;
}
export const AdvancedQuestionUI: React.FC<AdvancedQuestionUIProps> = ({ question, onSubmit }) => {
    const [answers, setAnswers] = useState<{ quantity: string, name: string }[]>([]);

    useEffect(() => {
        setAnswers(Array(question.cocktail.ingredients.length).fill({ quantity: '', name: '' }));
    }, [question]);

    const handleInputChange = (index: number, part: 'quantity' | 'name', value: string) => {
        const newAnswers = [...answers];
        newAnswers[index] = { ...newAnswers[index], [part]: value };
        setAnswers(newAnswers);
    };

    return (
        <div>
            <h2 className="text-2xl mb-6 text-center text-gray-300">Build the recipe for the <span className="font-bold text-white">{question.cocktail.name}</span>:</h2>
             <div className="space-y-4 font-mono text-lg mb-6">
                {answers.map((_, i) => (
                    <div key={i} className="flex items-center flex-wrap gap-2">
                         <input
                            type="text"
                            value={answers[i].quantity}
                            onChange={(e) => handleInputChange(i, 'quantity', e.target.value)}
                            className="bg-gray-900 border-b-2 border-gray-600 focus:border-amber-400 outline-none text-amber-300 p-1 rounded-sm flex-grow sm:flex-grow-0 sm:w-32"
                            placeholder="Amount"
                        />
                         <input
                            type="text"
                            value={answers[i].name}
                            onChange={(e) => handleInputChange(i, 'name', e.target.value)}
                            className="bg-gray-900 border-b-2 border-gray-600 focus:border-amber-400 outline-none text-amber-300 p-1 rounded-sm flex-grow"
                            placeholder="Ingredient"
                        />
                    </div>
                ))}
            </div>
             <button onClick={() => onSubmit(answers)} className="w-full mt-4 p-3 bg-amber-400 text-gray-900 font-bold rounded-lg hover:bg-amber-500 transition-colors">
                Submit Recipe
            </button>
        </div>
    );
};


// Feedback Modal
interface GameFeedbackModalProps {
    isCorrect: boolean;
    question: GameQuestion;
    onNextRound: () => void;
}
export const GameFeedbackModal: React.FC<GameFeedbackModalProps> = ({ isCorrect, question, onNextRound }) => {
    const renderCorrectAnswer = () => {
        if (question.type === 'base-spirit') {
            return <p>The correct answer was: <strong>{question.correctAnswer}</strong></p>
        }
        return (
             <div>
                <p className="font-bold mb-2">The correct recipe is:</p>
                <ul className="list-disc list-inside">
                    {question.cocktail.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                </ul>
            </div>
        )
    }
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 backdrop-blur-sm">
            <div className={`bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg text-center p-8 border-t-8 ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                <h2 className={`text-4xl font-extrabold mb-4 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>{isCorrect ? "Correct!" : "Not Quite!"}</h2>
                <div className="text-gray-300 mb-6 text-left">
                    {!isCorrect && renderCorrectAnswer()}
                </div>
                <button onClick={onNextRound} className="w-full p-3 bg-amber-400 text-gray-900 font-bold rounded-lg hover:bg-amber-500 transition-colors">
                    Next Round
                </button>
            </div>
        </div>
    );
}

// Game Over Screen
interface GameOverScreenProps {
    score: number;
    total: number;
    feedback: string;
    onPlayAgain: () => void;
    onExit: () => void;
}
export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, total, feedback, onPlayAgain, onExit }) => (
    <div className="fixed inset-0 bg-gray-900 z-50 flex justify-center items-center p-4">
        <div className="text-center">
            <h2 className="text-6xl font-extrabold text-amber-400 mb-4">Game Over</h2>
            <p className="text-3xl text-white mb-2">Your final score is</p>
            <p className="text-7xl font-bold text-white mb-6">{score} / {total}</p>
            <p className="text-xl text-gray-400 max-w-md mx-auto mb-10">{feedback}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <button onClick={onPlayAgain} className="px-8 py-3 bg-amber-400 text-gray-900 font-bold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-400/20">
                    Play Again
                </button>
                 <button onClick={onExit} className="px-8 py-3 bg-gray-700 text-gray-300 font-semibold rounded-full hover:bg-gray-600 transition-colors">
                    Return to Menu
                </button>
            </div>
        </div>
    </div>
);