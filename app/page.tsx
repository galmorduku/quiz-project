"use client";

import { useState } from "react";

type Personality = "bold" | "zen" | "artisan" | "indulgent";

interface Answer {
  text: string;
  emoji: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "What's your ideal weekend morning?",
    answers: [
      { text: "Up early for an adventure", emoji: "🏔️", personality: "bold" },
      { text: "Peaceful meditation and journaling", emoji: "🧘", personality: "zen" },
      { text: "Working on a creative passion project", emoji: "🎨", personality: "artisan" },
      { text: "Sleeping in, then a decadent brunch", emoji: "🥞", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a fictional character to grab coffee with:",
    answers: [
      { text: "Indiana Jones", emoji: "🦁", personality: "bold" },
      { text: "Gandalf", emoji: "🧙", personality: "zen" },
      { text: "Wes Anderson (any character)", emoji: "🎭", personality: "artisan" },
      { text: "The Great Gatsby", emoji: "👑", personality: "indulgent" },
    ],
  },
  {
    question: "You find a mysterious door. What's behind it?",
    answers: [
      { text: "An unexplored world full of challenges", emoji: "🌋", personality: "bold" },
      { text: "A perfectly still zen garden", emoji: "🌿", personality: "zen" },
      { text: "A gallery of rare, one-of-a-kind art", emoji: "🖼️", personality: "artisan" },
      { text: "A room made entirely of chocolate", emoji: "🍫", personality: "indulgent" },
    ],
  },
  {
    question: "How do you approach a long to-do list?",
    answers: [
      { text: "Attack it head-on, full speed", emoji: "⚡", personality: "bold" },
      { text: "One task at a time, mindfully", emoji: "📝", personality: "zen" },
      { text: "Focus on quality over quantity", emoji: "✨", personality: "artisan" },
      { text: "Procrastinate with something fun first", emoji: "🛋️", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a travel destination:",
    answers: [
      { text: "Patagonia - rugged and remote", emoji: "🏜️", personality: "bold" },
      { text: "Kyoto - serene temples and gardens", emoji: "🗾", personality: "zen" },
      { text: "Small-town Italy - hidden gems only", emoji: "🇮🇹", personality: "artisan" },
      { text: "Paris - cafés, pastries, romance", emoji: "🇫🇷", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a color that speaks to you:",
    answers: [
      { text: "Bold red", emoji: "🔴", personality: "bold" },
      { text: "Clean white", emoji: "⚪", personality: "zen" },
      { text: "Rich burgundy", emoji: "🟤", personality: "artisan" },
      { text: "Luxurious gold", emoji: "🟣", personality: "indulgent" },
    ],
  },
];

const results: Record<Personality, { name: string; coffee: string; tagline: string }> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
  },
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
  },
  artisan: {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
  },
  indulgent: {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
  },
};

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Personality, number>>({
    bold: 0,
    zen: 0,
    artisan: 0,
    indulgent: 0,
  });
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (personality: Personality) => {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = (): Personality => {
    return Object.entries(scores).reduce((a, b) => (b[1] > a[1] ? b : a))[0] as Personality;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({ bold: 0, zen: 0, artisan: 0, indulgent: 0 });
    setShowResult(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    const resultPersonality = getResult();
    const result = results[resultPersonality];

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="quiz-card max-w-lg w-full p-8 text-center">
          <div className="text-6xl mb-6">☕</div>
          <h1
            className="text-3xl font-semibold mb-2"
            style={{ fontFamily: "var(--font-lora)" }}
          >
            You&apos;re a {result.name}!
          </h1>
          <p className="text-lg text-[#6b5c4c] mb-6 italic">&quot;{result.tagline}&quot;</p>
          <div className="bg-[#f5efe8] rounded-2xl p-6 mb-8">
            <p className="text-sm text-[#8b7b6b] mb-2">Your perfect coffee:</p>
            <p
              className="text-2xl font-semibold text-[#8b6f4e]"
              style={{ fontFamily: "var(--font-lora)" }}
            >
              {result.coffee}
            </p>
          </div>
          <button onClick={resetQuiz} className="primary-button">
            Take Again
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="quiz-card max-w-lg w-full p-8">
        <div className="mb-6">
          <div className="flex justify-between text-sm text-[#8b7b6b] mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <h2
          className="text-2xl font-semibold mb-6"
          style={{ fontFamily: "var(--font-lora)" }}
        >
          {question.question}
        </h2>

        <div className="flex flex-col gap-3">
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(answer.personality)}
              className="answer-button flex items-center gap-3"
            >
              <span className="text-2xl">{answer.emoji}</span>
              <span>{answer.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
