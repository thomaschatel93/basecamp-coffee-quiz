"use client";

import { useState } from "react";

// ─── Data ───────────────────────────────────────────────────────────────────

const personalities = [
  {
    id: "adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live life at full intensity — and your coffee keeps up.",
    emoji: "🔥",
    cardBg: "bg-amber-700",
  },
  {
    id: "zen",
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Pure. Intentional. You appreciate quality over complexity.",
    emoji: "🧘",
    cardBg: "bg-stone-600",
  },
  {
    id: "health",
    name: "The Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Mindful choices, maximum energy. You fuel up thoughtfully.",
    emoji: "🌿",
    cardBg: "bg-green-700",
  },
  {
    id: "pragmatist",
    name: "Practical Pragmatist",
    coffee: "Large Drip — Whatever's Fresh",
    tagline: "No fuss, no fanfare. You get things done and coffee powers it.",
    emoji: "⚡",
    cardBg: "bg-orange-800",
  },
  {
    id: "refined",
    name: "The Refined Regular",
    coffee: "Flat White",
    tagline:
      "Consistent, discerning, and quietly excellent in everything you do.",
    emoji: "✨",
    cardBg: "bg-yellow-700",
  },
] as const;

type PersonalityId = (typeof personalities)[number]["id"];
type Personality = (typeof personalities)[number];

const questions: {
  text: string;
  options: { text: string; emoji: string; personality: PersonalityId }[];
}[] = [
  {
    text: "How do you typically start your morning?",
    options: [
      {
        text: "Jump up ready to take on the day",
        emoji: "🚀",
        personality: "adventurer",
      },
      {
        text: "Slowly, with intention and stillness",
        emoji: "🌅",
        personality: "zen",
      },
      {
        text: "Workout or healthy routine first",
        emoji: "🏃",
        personality: "health",
      },
      {
        text: "Efficiently — coffee and out the door",
        emoji: "⏱️",
        personality: "pragmatist",
      },
      {
        text: "My same perfect ritual, every day",
        emoji: "☕",
        personality: "refined",
      },
    ],
  },
  {
    text: "Your ideal weekend looks like...",
    options: [
      {
        text: "Exploring somewhere completely new",
        emoji: "🗺️",
        personality: "adventurer",
      },
      {
        text: "Quiet time reading or meditating",
        emoji: "📚",
        personality: "zen",
      },
      {
        text: "Farmers market and a long nature walk",
        emoji: "🌿",
        personality: "health",
      },
      {
        text: "Knocking out errands and side projects",
        emoji: "✅",
        personality: "pragmatist",
      },
      {
        text: "Brunch at your favourite spot",
        emoji: "🥂",
        personality: "refined",
      },
    ],
  },
  {
    text: "Your friends would describe you as:",
    options: [
      {
        text: "Bold and always up for anything",
        emoji: "🔥",
        personality: "adventurer",
      },
      {
        text: "Calm and difficult to rattle",
        emoji: "🧘",
        personality: "zen",
      },
      {
        text: "Health-conscious and mindful",
        emoji: "🌱",
        personality: "health",
      },
      {
        text: "Reliable and no-nonsense",
        emoji: "💪",
        personality: "pragmatist",
      },
      {
        text: "Tasteful and quietly consistent",
        emoji: "✨",
        personality: "refined",
      },
    ],
  },
  {
    text: "What matters most to you in a coffee order?",
    options: [
      {
        text: "Something intense and energising",
        emoji: "⚡",
        personality: "adventurer",
      },
      { text: "The quality of the beans", emoji: "🫘", personality: "zen" },
      {
        text: "Clean, plant-based ingredients",
        emoji: "🌿",
        personality: "health",
      },
      {
        text: "That it's large and ready fast",
        emoji: "🏃",
        personality: "pragmatist",
      },
      {
        text: "Perfectly crafted, every single time",
        emoji: "🎯",
        personality: "refined",
      },
    ],
  },
  {
    text: "Pick your perfect coffee shop vibe:",
    options: [
      {
        text: "Dark, moody, full of character",
        emoji: "🕯️",
        personality: "adventurer",
      },
      {
        text: "Minimalist with great natural light",
        emoji: "☀️",
        personality: "zen",
      },
      {
        text: "Bright, plant-filled, wholesome menu",
        emoji: "🌻",
        personality: "health",
      },
      {
        text: "Fast service and reliable wifi",
        emoji: "💻",
        personality: "pragmatist",
      },
      {
        text: "Your regular table already waiting",
        emoji: "🪑",
        personality: "refined",
      },
    ],
  },
];

// ─── Scoring ─────────────────────────────────────────────────────────────────

function calculateResult(answers: PersonalityId[]): Personality {
  const counts = answers.reduce<Record<string, number>>((acc, id) => {
    acc[id] = (acc[id] || 0) + 1;
    return acc;
  }, {});

  const winnerId = Object.entries(counts).sort(([idA, countA], [idB, countB]) => {
    if (countB !== countA) return countB - countA;
    // Tiebreaker: alphabetical by personality name
    const nameA = personalities.find((p) => p.id === idA)?.name ?? "";
    const nameB = personalities.find((p) => p.id === idB)?.name ?? "";
    return nameA.localeCompare(nameB);
  })[0][0];

  return personalities.find((p) => p.id === winnerId) ?? personalities[0];
}

// ─── Screens ─────────────────────────────────────────────────────────────────

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div
      className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center"
      style={{ boxShadow: "0 8px 32px rgba(107,68,35,0.15)" }}
    >
      <div className="text-5xl mb-4">☕</div>
      <p
        className="text-sm font-bold uppercase tracking-widest mb-2"
        style={{ color: "#C47B2B" }}
      >
        Basecamp Coffee
      </p>
      <h1
        className="text-3xl font-bold mb-4 leading-tight"
        style={{ fontFamily: "var(--font-playfair)", color: "#6B4423" }}
      >
        What's Your Coffee Personality?
      </h1>
      <p className="mb-8 leading-relaxed" style={{ color: "#A07850" }}>
        Answer 5 quick questions and discover your perfect coffee match — and
        what it says about you.
      </p>
      <button
        onClick={onStart}
        className="w-full py-3 px-8 rounded-full font-bold text-lg transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
        style={{ background: "#6B4423", color: "#F5ECD7" }}
      >
        Find My Coffee Personality
      </button>
    </div>
  );
}

function QuestionScreen({
  question,
  questionIndex,
  total,
  onAnswer,
}: {
  question: (typeof questions)[0];
  questionIndex: number;
  total: number;
  onAnswer: (id: PersonalityId) => void;
}) {
  const progressPct = (questionIndex / total) * 100;

  return (
    <div
      className="bg-white/70 backdrop-blur-sm rounded-2xl p-8"
      style={{ boxShadow: "0 8px 32px rgba(107,68,35,0.15)" }}
    >
      {/* Progress bar */}
      <div className="mb-6">
        <div
          className="flex justify-between text-sm mb-2"
          style={{ color: "#A07850" }}
        >
          <span>
            Question {questionIndex + 1} of {total}
          </span>
          <span>{Math.round(progressPct)}% done</span>
        </div>
        <div className="h-2 rounded-full" style={{ background: "#E8D5B7" }}>
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%`, background: "#C47B2B" }}
          />
        </div>
      </div>

      {/* Question text */}
      <h2
        className="text-xl font-bold mb-5"
        style={{ fontFamily: "var(--font-playfair)", color: "#6B4423" }}
      >
        {question.text}
      </h2>

      {/* Answer options */}
      <div className="flex flex-col gap-3">
        {question.options.map((option) => (
          <button
            key={option.personality}
            onClick={() => onAnswer(option.personality)}
            className="flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all
                       hover:scale-[1.01] active:scale-[0.99]
                       hover:border-[#C47B2B] hover:bg-[#C47B2B]/8"
            style={{ borderColor: "#E8D5B7", color: "#6B4423" }}
          >
            <span className="text-2xl">{option.emoji}</span>
            <span className="font-medium">{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultScreen({
  personality,
  onRestart,
}: {
  personality: Personality;
  onRestart: () => void;
}) {
  return (
    <div
      className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center"
      style={{ boxShadow: "0 8px 32px rgba(107,68,35,0.15)" }}
    >
      <p
        className="text-sm font-bold uppercase tracking-widest mb-4"
        style={{ color: "#C47B2B" }}
      >
        Your Coffee Personality
      </p>

      {/* Personality card */}
      <div className={`${personality.cardBg} rounded-2xl p-8 mb-6 text-white`}>
        <div className="text-6xl mb-3">{personality.emoji}</div>
        <h2
          className="text-2xl font-bold mb-1"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {personality.name}
        </h2>
        <p className="text-white/80 text-sm">
          Your drink: {personality.coffee}
        </p>
      </div>

      <p
        className="text-lg mb-8 leading-relaxed italic"
        style={{ fontFamily: "var(--font-playfair)", color: "#6B4423" }}
      >
        &ldquo;{personality.tagline}&rdquo;
      </p>

      <button
        onClick={onRestart}
        className="w-full py-3 px-8 rounded-full font-bold transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] mb-3"
        style={{ background: "#6B4423", color: "#F5ECD7" }}
      >
        Take it again
      </button>
      <p className="text-sm" style={{ color: "#A07850" }}>
        Show your barista — they&apos;ll make it perfectly. ☕
      </p>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

type Screen = "intro" | "quiz" | "result";

export default function QuizPage() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityId[]>([]);
  const [result, setResult] = useState<Personality | null>(null);

  const handleAnswer = (personalityId: PersonalityId) => {
    const newAnswers = [...answers, personalityId];

    if (currentQuestion === questions.length - 1) {
      setResult(calculateResult(newAnswers));
      setAnswers(newAnswers);
      setScreen("result");
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleRestart = () => {
    setScreen("intro");
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {screen === "intro" && (
          <IntroScreen onStart={() => setScreen("quiz")} />
        )}
        {screen === "quiz" && (
          <QuestionScreen
            question={questions[currentQuestion]}
            questionIndex={currentQuestion}
            total={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {screen === "result" && result && (
          <ResultScreen personality={result} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}
