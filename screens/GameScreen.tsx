import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { GameDifficulty, GameQuestion, BaseSpiritQuestion, IntermediateQuestion, AdvancedQuestion } from '../game/types';
import { generateQuestions, checkBaseSpiritAnswer, checkIntermediateAnswer, checkAdvancedAnswer, getFeedback } from '../game/logic';
import { GameFeedbackModal, EasyQuestionUI, IntermediateQuestionUI, AdvancedQuestionUI, GameOverScreen } from '../components/GameUI';

const TOTAL_ROUNDS = 20;

interface GameScreenProps {
    difficulty: GameDifficulty;
    onExit: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ difficulty, onExit }) => {
    const [questions, setQuestions] = useState<GameQuestion[]>([]);
    const [currentRound, setCurrentRound] = useState(0);
    const [score, setScore] = useState(0);
    const [userAnswer, setUserAnswer] = useState<any>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isGameOver, setIsGameOver] = useState(false);

    useEffect(() => {
        setQuestions(generateQuestions(difficulty, TOTAL_ROUNDS));
    }, [difficulty]);

    const currentQuestion = useMemo(() => questions[currentRound], [questions, currentRound]);

    const handleAnswerSubmit = useCallback((answer: any) => {
        if (!currentQuestion) return;

        let correct = false;
        switch (currentQuestion.type) {
            case 'base-spirit':
                correct = checkBaseSpiritAnswer(currentQuestion, answer);
                break;
            case 'intermediate':
                correct = checkIntermediateAnswer(currentQuestion, answer);
                break;
            case 'advanced':
                correct = checkAdvancedAnswer(currentQuestion, answer);
                break;
        }

        if (correct) {
            setScore(prev => prev + 1);
        }
        setIsCorrect(correct);
        setShowFeedback(true);
    }, [currentQuestion]);
    
    const handleNextRound = useCallback(() => {
        setShowFeedback(false);
        setIsCorrect(null);
        setUserAnswer(null);

        if (currentRound < TOTAL_ROUNDS - 1) {
            setCurrentRound(prev => prev + 1);
        } else {
            setIsGameOver(true);
        }
    }, [currentRound]);

    const handlePlayAgain = useCallback(() => {
        setQuestions(generateQuestions(difficulty, TOTAL_ROUNDS));
        setCurrentRound(0);
        setScore(0);
        setUserAnswer(null);
        setIsCorrect(null);
        setShowFeedback(false);
        setIsGameOver(false);
    }, [difficulty]);

    if (isGameOver) {
        return <GameOverScreen score={score} total={TOTAL_ROUNDS} feedback={getFeedback(score/TOTAL_ROUNDS)} onPlayAgain={handlePlayAgain} onExit={onExit} />;
    }

    if (!currentQuestion) {
        return <div className="flex items-center justify-center min-h-screen">Loading Game...</div>;
    }

    const renderQuestion = () => {
        switch (currentQuestion.type) {
            case 'base-spirit':
                return <EasyQuestionUI question={currentQuestion as BaseSpiritQuestion} onSubmit={handleAnswerSubmit} />;
            case 'intermediate':
                return <IntermediateQuestionUI question={currentQuestion as IntermediateQuestion} onSubmit={handleAnswerSubmit} />;
            case 'advanced':
                return <AdvancedQuestionUI question={currentQuestion as AdvancedQuestion} onSubmit={handleAnswerSubmit} />;
            default:
                return null;
        }
    };

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-amber-400">{difficulty} Mode</h1>
                    <p className="text-gray-400">Round {currentRound + 1} of {TOTAL_ROUNDS} | Score: {score}</p>
                </div>
                <button onClick={onExit} className="px-4 py-2 bg-gray-700 text-gray-300 font-semibold rounded-full hover:bg-gray-600 transition-colors">
                    Exit Game
                </button>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                {renderQuestion()}
            </div>

            {showFeedback && (
                <GameFeedbackModal
                    isCorrect={isCorrect!}
                    question={currentQuestion}
                    onNextRound={handleNextRound}
                />
            )}
        </div>
    );
};

export default GameScreen;
