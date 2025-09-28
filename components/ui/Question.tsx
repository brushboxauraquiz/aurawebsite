// components/ui/Question.tsx
export type AxisKey = "energy" | "focus" | "style" | "spirit";

export type OptionRaw = {
  label: string;
  hint?: string;
  value: AxisKey;
};

export type Question = {
  text: string;
  options: OptionRaw[];
};

export const QUESTIONS: Question[] = [
  {
    text: "When life feels overwhelming, what’s your natural reset?",
    options: [
      { label: "Move — run, dance, or let off steam", value: "energy" },
      { label: "Quietly reflect and make a plan", value: "focus" },
      { label: "Express myself through creativity", value: "style" },
      { label: "Pray, meditate, or connect inwardly", value: "spirit", hint: "Your inner anchor" },
    ],
  },
  {
    text: "Which feeling do you most crave to return to?",
    options: [
      { label: "Passion and excitement", value: "energy" },
      { label: "Clarity and sharp thinking", value: "focus" },
      { label: "Beauty and inspiration", value: "style" },
      { label: "Peace and belonging", value: "spirit" },
    ],
  },
  {
    text: "When you enter a room, people notice your…",
    options: [
      { label: "Vibrant presence", value: "energy" },
      { label: "Calm, collected aura", value: "focus" },
      { label: "Unique sense of style", value: "style" },
      { label: "Grounded and soulful energy", value: "spirit" },
    ],
  },
  {
    text: "What drives your best decisions?",
    options: [
      { label: "Gut instincts and passion", value: "energy" },
      { label: "Logic and analysis", value: "focus" },
      { label: "Intuition and creativity", value: "style" },
      { label: "Faith, values, or inner guidance", value: "spirit" },
    ],
  },
  {
    text: "Your ideal morning begins with…",
    options: [
      { label: "Movement — workout or stretch", value: "energy" },
      { label: "A to-do list and clear goals", value: "focus" },
      { label: "Music, journaling, or self-expression", value: "style" },
      { label: "Meditation, prayer, or gratitude", value: "spirit" },
    ],
  },
  {
    text: "Which word feels most like home?",
    options: [
      { label: "Action", value: "energy" },
      { label: "Clarity", value: "focus" },
      { label: "Expression", value: "style" },
      { label: "Harmony", value: "spirit" },
    ],
  },
  {
    text: "When you’re at your strongest, you…",
    options: [
      { label: "Inspire people with enthusiasm", value: "energy" },
      { label: "Guide people with wisdom", value: "focus" },
      { label: "Move people with beauty", value: "style" },
      { label: "Heal people with presence", value: "spirit" },
    ],
  },
  {
    text: "What role do you play in your friendships?",
    options: [
      { label: "The motivator — pushing everyone forward", value: "energy" },
      { label: "The planner — keeping things organized", value: "focus" },
      { label: "The vibe-setter — making moments magical", value: "style" },
      { label: "The anchor — offering comfort and meaning", value: "spirit" },
    ],
  },
  {
    text: "What do you most want others to feel around you?",
    options: [
      { label: "Excited and alive", value: "energy" },
      { label: "Safe and understood", value: "focus" },
      { label: "Inspired and uplifted", value: "style" },
      { label: "Connected and peaceful", value: "spirit" },
    ],
  },
  {
    text: "Which path excites you most?",
    options: [
      { label: "Adventures that test my limits", value: "energy" },
      { label: "Challenges that sharpen my mind", value: "focus" },
      { label: "Journeys that expand my creativity", value: "style" },
      { label: "Experiences that deepen my spirit", value: "spirit" },
    ],
  },
  {
    text: "What gives your life the most meaning?",
    options: [
      { label: "Pursuing bold dreams", value: "energy" },
      { label: "Growing in knowledge", value: "focus" },
      { label: "Creating beauty and joy", value: "style" },
      { label: "Living true to my purpose", value: "spirit" },
    ],
  },
  {
    text: "If you could be remembered for one thing, what would it be?",
    options: [
      { label: "My passion and energy", value: "energy" },
      { label: "My wisdom and clarity", value: "focus" },
      { label: "My creativity and originality", value: "style" },
      { label: "My compassion and spirit", value: "spirit" },
    ],
  },
];