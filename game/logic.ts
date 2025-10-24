import { cocktails } from '../data/cocktails';
import { Cocktail } from '../types';
import { GameDifficulty, GameQuestion, BaseSpiritQuestion, IntermediateQuestion, AdvancedQuestion, FillInTheBlankIngredient } from './types';

// --- Helpers ---
const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const getRandomItems = <T>(array: T[], count: number): T[] => {
    return shuffleArray(array).slice(0, count);
}

const normalizeString = (str: string) => str.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g,"").trim();

const normalizeNumberString = (str: string): number | null => {
    if (!str) return null;
    const s = str.trim()
        .replace('½', '1/2')
        .replace('¼', '1/4')
        .replace('¾', '3/4');

    if (s.includes('/')) {
        const parts = s.split(/[\s/]+/); // Handles "1 1/2" and "1/2"
        if (parts.length === 3) { // "1 1/2" -> ["1", "1", "2"]
            return parseInt(parts[0], 10) + parseInt(parts[1], 10) / parseInt(parts[2], 10);
        }
        if (parts.length === 2) { // "1/2" -> ["1", "2"]
            return parseInt(parts[0], 10) / parseInt(parts[1], 10);
        }
    }
    
    const num = parseFloat(s);
    return isNaN(num) ? null : num;
};


// --- Constants ---
const BASE_SPIRITS: string[] = ['Whiskey', 'Gin', 'Rum', 'Vodka', 'Tequila', 'Brandy', 'Scotch', 'Cognac', 'Mezcal', 'Pisco', 'Absinthe', 'Sherry', 'Bourbon', 'Rye'];

// --- Data Parsing ---
export const getBaseSpirit = (cocktail: Cocktail): string | null => {
    const ingredientsLower = cocktail.ingredients.map(ing => ing.toLowerCase());
    for (const ingredient of ingredientsLower) {
        for (const spirit of BASE_SPIRITS) {
            if (ingredient.includes(spirit.toLowerCase())) {
                if (spirit === 'Rye' || spirit === 'Bourbon') return 'Whiskey';
                return spirit;
            }
        }
    }
    return null;
}

export const parseIngredient = (ingredientStr: string): { number: string; unit: string; name: string } => {
    const trimmed = ingredientStr.trim();
    
    // Regex for number (including fractions and ranges), unit, and the rest is the name.
    const regex = /^([\d./½¼¾–\s-]+|one|half of a)\s*((?:oz|ounce|ounces|dash|dashes|tsp|teaspoon|drops|splash|barspoon|part|parts|cup|egg white|mint leaves|leaves|slices|piece|pieces|sugar cube)[.s]*)?\s*(.*)$/i;
    
    const match = trimmed.match(regex);
    
    if (match) {
        const number = match[1] ? match[1].trim() : '';
        const unit = match[2] ? match[2].trim() : '';
        let name = match[3] ? match[3].trim() : '';

        // Handle cases like "1 dash each..."
        if (name.toLowerCase().startsWith('each')) {
            return { number, unit: `${unit} each`, name: name.substring(4).trim() };
        }
        return { number, unit, name };
    }
    
    // Fallback for ingredients with no leading number, e.g., "Soda water" or "Dash of bitters"
    const noNumberRegex = /^((?:dash|splash)\s*(?:of)?)\s*(.*)/i;
    const noNumberMatch = trimmed.match(noNumberRegex);
    if (noNumberMatch) {
        return { number: '', unit: noNumberMatch[1].trim(), name: noNumberMatch[2].trim() };
    }

    // Ultimate fallback for things like "Soda Water"
    return { number: '', unit: '', name: trimmed };
};


// --- Question Generation ---

const generateEasyQuestion = (cocktail: Cocktail): BaseSpiritQuestion | null => {
    const correctAnswer = getBaseSpirit(cocktail);
    if (!correctAnswer) return null;

    const otherSpirits = BASE_SPIRITS.filter(s => s.toLowerCase() !== correctAnswer.toLowerCase());
    const options = shuffleArray([correctAnswer, ...getRandomItems(otherSpirits, 3)]);
    return { type: 'base-spirit', cocktail, options, correctAnswer };
};

const generateIntermediateQuestion = (cocktail: Cocktail): IntermediateQuestion => {
    const parsedIngredients = cocktail.ingredients.map(ing => parseIngredient(ing));
    
    const allParts: { ingIndex: number; part: 'number' | 'name'; value: string }[] = [];
    parsedIngredients.forEach((pIng, i) => {
        if (pIng.number) allParts.push({ ingIndex: i, part: 'number', value: pIng.number });
        if (pIng.name) allParts.push({ ingIndex: i, part: 'name', value: pIng.name });
    });

    const blanksToMake = Math.min(2, allParts.length);
    const partsToBlank = getRandomItems(allParts, blanksToMake);
    
    const ingredientsWithBlanks: FillInTheBlankIngredient[] = cocktail.ingredients.map((original, i) => {
        const parsed = parsedIngredients[i];
        const parts = [];
        
        const isNumberBlank = partsToBlank.some(b => b.ingIndex === i && b.part === 'number');
        const isNameBlank = partsToBlank.some(b => b.ingIndex === i && b.part === 'name');

        if(parsed.number) parts.push({ value: parsed.number, isBlank: isNumberBlank, part: 'number' });
        if(parsed.unit) parts.push({ value: parsed.unit, isBlank: false, part: 'unit' });
        if(parsed.name) parts.push({ value: parsed.name, isBlank: isNameBlank, part: 'name' });
        
        if (parts.length === 0 && original) {
            parts.push({ value: original, isBlank: false, part: 'name' });
        }

        return { parts, original };
    });

    return { type: 'intermediate', cocktail, ingredients: ingredientsWithBlanks };
};

const generateAdvancedQuestion = (cocktail: Cocktail): AdvancedQuestion => {
    return { type: 'advanced', cocktail };
};

export const generateQuestions = (difficulty: GameDifficulty, count: number): GameQuestion[] => {
    const selectedCocktails = getRandomItems(cocktails, count);
    let questions: GameQuestion[] = [];
    
    selectedCocktails.forEach(cocktail => {
        let question: GameQuestion | null = null;
        if (difficulty === GameDifficulty.EASY) {
            question = generateEasyQuestion(cocktail);
        } else if (difficulty === GameDifficulty.INTERMEDIATE) {
            question = generateIntermediateQuestion(cocktail);
        } else if (difficulty === GameDifficulty.ADVANCED) {
            question = generateAdvancedQuestion(cocktail);
        }
        if (question) {
            questions.push(question);
        }
    });

    // Ensure we have enough questions
    if(questions.length < count && difficulty === GameDifficulty.EASY) {
        const moreCocktails = shuffleArray(cocktails.filter(c => !selectedCocktails.includes(c)));
        for(const c of moreCocktails) {
            const q = generateEasyQuestion(c);
            if (q) questions.push(q);
            if (questions.length >= count) break;
        }
    }
    
    return questions.slice(0, count);
}


// --- Answer Checking ---

const areNumbersEquivalent = (numStr1: string, numStr2: string): boolean => {
    const n1 = normalizeNumberString(numStr1);
    const n2 = normalizeNumberString(numStr2);

    if (n1 !== null && n2 !== null) {
        return Math.abs(n1 - n2) < 0.01; // Epsilon comparison for float precision
    }

    // Fallback to string comparison for ranges like "6-8" or words like "one"
    return normalizeString(numStr1) === normalizeString(numStr2);
};


export const checkBaseSpiritAnswer = (question: BaseSpiritQuestion, answer: string): boolean => {
    return normalizeString(answer) === normalizeString(question.correctAnswer);
};

export const checkIntermediateAnswer = (question: IntermediateQuestion, answers: string[]): boolean => {
    const correctBlanks = question.ingredients
        .flatMap(ing => ing.parts)
        .filter(part => part.isBlank);
    
    if (correctBlanks.length !== answers.length) return false;

    return correctBlanks.every((blank, i) => {
        const userAnswer = answers[i];
        if (blank.part === 'number') {
            return areNumbersEquivalent(userAnswer, blank.value);
        }
        // It's a 'name' part
        return normalizeString(userAnswer) === normalizeString(blank.value);
    });
};

export const checkAdvancedAnswer = (question: AdvancedQuestion, answers: { quantity: string, name: string }[]): boolean => {
    if (question.cocktail.ingredients.length !== answers.length) return false;
    
    const correctParsed = question.cocktail.ingredients.map(ing => parseIngredient(ing));

    return answers.every((userAns, i) => {
        const correctAns = correctParsed[i];
        
        // Check name first
        if (normalizeString(userAns.name) !== normalizeString(correctAns.name)) {
            return false;
        }

        // Check quantity (number and unit together)
        const userParsed = parseIngredient(`${userAns.quantity} ${userAns.name}`); // Reparse to separate number/unit
        
        if (normalizeString(userParsed.unit) !== normalizeString(correctAns.unit)) {
             // Handle pluralization like ounce vs ounces
            if (normalizeString(userParsed.unit).slice(0, -1) !== normalizeString(correctAns.unit) &&
                normalizeString(correctAns.unit).slice(0, -1) !== normalizeString(userParsed.unit)) {
                return false;
            }
        }

        if (!correctAns.number && !userParsed.number) return true; // e.g., "Soda Water"

        return areNumbersEquivalent(userParsed.number, correctAns.number);
    });
};


// --- Feedback Generation ---
export const getFeedback = (scorePercentage: number): string => {
    if (scorePercentage === 1) return "Perfection! You're a true master mixologist. Your knowledge is unparalleled!";
    if (scorePercentage >= 0.8) return "Excellent work! You have an impressive command of cocktail craft. Cheers to you!";
    if (scorePercentage >= 0.6) return "Great job! You clearly know your way around a bar. Keep refining those skills!";
    if (scorePercentage >= 0.4) return "Solid effort! You're building a great foundation of cocktail knowledge.";
    return "A good start! Every expert was once a beginner. Keep practicing and exploring the world of cocktails!";
};
