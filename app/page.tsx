"use client";

import React, { useMemo, useRef, useState } from "react";
import NextImage from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import AuraPainting from "@/components/ui/AuraPainting";
import Background from "@/components/ui/background";
import { QUESTIONS } from "@/components/ui/Question";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

/* ===========================
   Axis + Option types
   =========================== */
export type AxisKey = "energy" | "focus" | "style" | "spirit";

export type OptionRaw = {
  label: string;
  hint?: string;
  weights?: Partial<Record<AxisKey, number>>;
  value?: AxisKey;
  code?: string;
};

/* ===========================
   Profiles
   =========================== */
type Profile = {
  code: string;
  name: string;
  gradient: string[];
  blurb: string;
  traits: string[];
  textColor?: string;
};

const PROFILES: Record<string, Profile> = {
  NE: {
    code: "NE",
    name: "Neon Ember",
    gradient: ["#ff4e00", "#ff0080"],
    blurb: "Burning intensity and fearless creativity — you thrive in momentum.",
    traits: ["Bold", "Fiery", "Driven"],
    textColor: "#ffffff",
  },
  NA: {
    code: "NA",
    name: "Neon Aqua",
    gradient: ["#00f5ff", "#008cff"],
    blurb: "Fluid, sharp, and alive — you flow with clarity and precision.",
    traits: ["Adaptive", "Clever", "Dynamic"],
    textColor: "#0b0b0b",
  },
  NL: {
    code: "NL",
    name: "Neon Lime",
    gradient: ["#b6ff00", "#39ff14"],
    blurb: "Fresh energy and fearless spark — you embody growth and daring ideas.",
    traits: ["Playful", "Inventive", "Bright"],
    textColor: "#0b0b0b",
  },
  NR: {
    code: "NR",
    name: "Neon Ruby",
    gradient: ["#ff003c", "#ff5f00"],
    blurb: "Passionate, raw, and unstoppable — you ignite sparks wherever you go.",
    traits: ["Passionate", "Courageous", "Magnetic"],
    textColor: "#ffffff",
  },
  NI: {
    code: "NI",
    name: "Neon Indigo",
    gradient: ["#4b00ff", "#7a00ff"],
    blurb: "Mysterious depth with futuristic vision — you see beyond the surface.",
    traits: ["Visionary", "Mystical", "Focused"],
    textColor: "#ffffff",
  },
  NS: {
    code: "NS",
    name: "Neon Silver",
    gradient: ["#d9faff", "#a1ffef"],
    blurb: "Cool brilliance and calm energy — you bring balance in motion.",
    traits: ["Calm", "Precise", "Resilient"],
    textColor: "#0b0b0b",
  },
  NG: {
    code: "NG",
    name: "Neon Galaxy",
    gradient: ["#ff00ff", "#00f5ff", "#0aff0a"],
    blurb: "Expansive, radiant, and otherworldly — your aura is infinite possibility.",
    traits: ["Expansive", "Imaginative", "Magnetic"],
    textColor: "#ffffff",
  },
  NT: {
    code: "NT",
    name: "Neon Twilight",
    gradient: ["#ff0099", "#493240"],
    blurb: "Dreamy, bold, and a little surreal — you thrive in the liminal spaces.",
    traits: ["Dreamer", "Creative", "Magnetic"],
    textColor: "#ffffff",
  },
};

/* ===========================
   Axis logic
   =========================== */
type Axes = Record<AxisKey, number>;

/** Map (top, second) -> profile */
const PROFILE_BY_PAIR: Record<
  AxisKey,
  Partial<Record<AxisKey, keyof typeof PROFILES>>
> = {
  energy: { focus: "NE", style: "NR", spirit: "NG" },
  focus: { energy: "NA", style: "NS", spirit: "NI" },
  style: { energy: "NL", focus: "NT", spirit: "NS" },
  spirit: { energy: "NG", focus: "NI", style: "NT" },
};

function fallbackByTop(top: AxisKey): keyof typeof PROFILES {
  switch (top) {
    case "energy": return "NE";
    case "focus":  return "NA";
    case "style":  return "NL";
    case "spirit": return "NR";
    default:       return "NE";
  }
}

function pickProfile(axes: Axes): Profile {
  type Pair = [AxisKey, number];
  const pairs: Pair[] = [
    ["energy", axes.energy],
    ["focus", axes.focus],
    ["style", axes.style],
    ["spirit", axes.spirit],
  ];

  pairs.sort((a, b) => b[1] - a[1]);
  const top: AxisKey = pairs[0]![0];
  const second: AxisKey = pairs[1]![0];
  const code =
    PROFILE_BY_PAIR[top]?.[second] ??
    PROFILE_BY_PAIR[second]?.[top] ??
    fallbackByTop(top);
  return PROFILES[code];
}

/* ===========================
   Weights helper
   =========================== */
function getWeights(opt: OptionRaw): Axes {
  const base: Axes = { energy: 0, focus: 0, style: 0, spirit: 0 };

  if (opt.weights) {
    return {
      energy: opt.weights.energy ?? 0,
      focus:  opt.weights.focus  ?? 0,
      style:  opt.weights.style  ?? 0,
      spirit: opt.weights.spirit ?? 0,
    };
  }
  if (opt.value) {
    return { ...base, [opt.value]: 1 };
  }

  // fallback heuristic
  const txt = (opt.label || "").toLowerCase();
  if (/spirit|soul|inner|peace|meditat/.test(txt)) return { ...base, spirit: 1 };
  if (/style|art|creative|beauty|design/.test(txt)) return { ...base, style: 1 };
  if (/focus|plan|study|think|read/.test(txt))     return { ...base, focus: 1 };
  if (/energy|run|dance|play|advent/.test(txt))    return { ...base, energy: 1 };

  return base;
}

/* ===========================
   Page Component
   =========================== */
export default function Page() {
  const total = QUESTIONS.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(Array(total).fill(null));
  const finished = step >= total;
  const resultRef = useRef<HTMLDivElement | null>(null);
  const progress = (step / total) * 100;

  const { energy, focus, style, spirit, profile } = useMemo(() => {
    let energy = 0, focus = 0, style = 0, spirit = 0;

    QUESTIONS.forEach((q, idx) => {
      const sel = answers[idx];
      if (sel !== null && sel !== undefined) {
        const lopt = q.options[sel] as OptionRaw | undefined;
        if (lopt) {
          const w = getWeights(lopt);
          energy += w.energy;
          focus += w.focus;
          style += w.style;
          spirit += w.spirit;
        }
      }
    });

    // Always return a valid profile
    const profile = pickProfile({ energy, focus, style, spirit });
    return { energy, focus, style, spirit, profile };
  }, [answers]);

  const restart = () => {
    setStep(0);
    setAnswers(Array(total).fill(null));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const downloadAura = async () => {
    const wrap = resultRef.current;
    if (!wrap) return;
    const svg = wrap.querySelector("svg");
    if (!svg) return;

    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const img = new window.Image();
    img.onload = () => {
      const vb = (svg as SVGSVGElement).viewBox.baseVal;
      const w = Math.round((vb?.width || 1000) * 2);
      const h = Math.round((vb?.height || 700) * 2);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${profile.name}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  };

  return (
    <>
      <Background />

      {/* Header */}
      <header className="mx-auto mt-6 mb-8 flex flex-col items-center text-center z-10 relative">
        <NextImage
          src="/Brushbox.png"
          alt="Brushbox"
          width={1200}
          height={400}
          priority
          className="w-[420px] md:w-[560px] h-auto select-none"
        />

        <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 bg-clip-text text-transparent">
          Find Your Dopamine Aura ✨
        </h1>
        <p className="mt-2 text-sm md:text-base text-slate-600">
          12 thoughtful questions — discover your color and what it says about you.
        </p>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-4 md:px-6 pb-24">
        {!finished ? (
          <Card className="bg-white shadow-xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-slate-700">
                Question {step + 1} / {total}
              </CardTitle>
              <Progress value={progress} className="h-2" />
            </CardHeader>

            <CardContent className="space-y-4 pb-6">
              <p className="text-xl mb-2">{QUESTIONS[step].text}</p>
              <div className="grid gap-3">
                {QUESTIONS[step].options.map((opt, idx) => (
                  <Button
                    key={idx}
                    className={`w-full justify-start px-4 py-3 text-left ${
                      answers[step] === idx
                        ? "ring-2 ring-indigo-300"
                        : "bg-gray-50 hover:bg-gray-100"
                    }`}
                    variant="secondary"
                    onClick={() => {
                      const next = [...answers];
                      next[step] = idx;
                      setAnswers(next);
                      setTimeout(
                        () => setStep((s) => Math.min(s + 1, total)),
                        120
                      );
                    }}
                  >
                    <div>
                      <div className="font-medium text-slate-800">
                        {opt.label}
                      </div>
                      {opt.hint && (
                        <div className="text-xs text-slate-500 mt-1">
                          {opt.hint}
                        </div>
                      )}
                    </div>
                  </Button>
                ))}
              </div>
              <div className="flex gap-3 pt-4">
                <Button
                  variant="ghost"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                >
                  Back
                </Button>
                <Button variant="ghost" onClick={restart}>
                  Restart
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div
                ref={resultRef}
                className="relative isolate rounded-2xl overflow-hidden bg-white shadow-xl ring-1 ring-black/5"
              >
                <div className="w-full" style={{ aspectRatio: "1000 / 700" }}>
                  <AuraPainting
                    c1={profile.gradient[0]}
                    c2={profile.gradient[1]}
                    textColor={profile.textColor ?? "#0b0b0b"}
                    seed={profile.code}
                    className="w-full h-full"
                    breathing
                  />
                </div>
                <div className="pointer-events-none absolute bottom-4 right-4 text-xs font-medium opacity-90">
                  {profile.name}
                </div>
              </div>
              <div className="mx-auto mt-6 max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                  {profile.name}
                </h2>
                <p className="mt-2 text-slate-600 leading-relaxed">
                  {profile.blurb}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.traits.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="mt-6 flex gap-4">
                  <Button onClick={downloadAura}>Download Aura</Button>
                  <Button variant="ghost" onClick={restart}>
                    Restart
                  </Button>
                </div>
                <div className="text-xs text-slate-400 mt-2">
                  energy: {energy} • focus: {focus} • style: {style} • spirit:{" "}
                  {spirit}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </>
  );
}