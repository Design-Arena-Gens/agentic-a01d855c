"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  type AgentInput,
  type FormatFocus,
  type ViralVideoPlan,
  generateViralPlan,
} from "@/lib/agent";

const toneChoices: { label: string; value: AgentInput["tone"] }[] = [
  { label: "Educational Depth", value: "educational" },
  { label: "Entertaining Energy", value: "entertaining" },
  { label: "Inspiring Momentum", value: "inspiring" },
  { label: "Edgy Hot Takes", value: "edgy" },
];

const goalChoices: { label: string; value: AgentInput["goal"] }[] = [
  { label: "Explode Subscribers", value: "subscribers" },
  { label: "Claim Authority", value: "authority" },
  { label: "Monetize Fast", value: "monetization" },
  { label: "Build Community", value: "community" },
];

const focusChoices: { label: string; value: FormatFocus }[] = [
  { label: "Long-Form Bangers", value: "long-form" },
  { label: "Shorts Flywheel", value: "shorts" },
  { label: "Hybrid Domination", value: "both" },
];

const starterInput: AgentInput = {
  niche: "AI productivity",
  audience: "ambitious solopreneurs",
  tone: "educational",
  goal: "subscribers",
  focus: "both",
  differentiator: "the systems nerd who turns chaos into viral clarity",
};

export default function Home() {
  const [input, setInput] = useState<AgentInput>(starterInput);
  const [plan, setPlan] = useState<ViralVideoPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const outlineHeadline = useMemo(() => {
    if (!plan) {
      return "Drop your niche and unleash the viral operator.";
    }

    return plan.headline;
  }, [plan]);

  const handleChange = <K extends keyof AgentInput>(
    field: K,
    value: AgentInput[K],
  ) => {
    setInput((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreset = () => {
    setInput({
      niche: "creator economy breakdowns",
      audience: "early-stage YouTube builders",
      tone: "inspiring",
      goal: "authority",
      focus: "both",
      differentiator: "ex-Netflix strategist decoding viral retention",
    });
    setPlan(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    window.setTimeout(() => {
      setPlan(generateViralPlan(input));
      setIsGenerating(false);
    }, 260);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_55%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-14 lg:px-10">
          <header className="space-y-4">
            <span className="inline-flex items-center rounded-full border border-slate-700/60 bg-slate-900/80 px-4 py-1 text-xs uppercase tracking-[0.2em] text-blue-300">
              YouTube Viral Architect
            </span>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Turn raw ideas into binge-worthy videos that rip through the feed.
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Feed the agent your niche, audience, and vibe. Instantly unlock
              titles, hooks, thumbnails, scripts, and retention tactics designed
              to stack millions of views.
            </p>
          </header>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,360px)_1fr]">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-6 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-white">Agent Input</h2>
                <button
                  type="button"
                  onClick={handlePreset}
                  className="text-sm text-blue-300 underline-offset-4 hover:text-blue-200 hover:underline"
                >
                  Load Viral Preset
                </button>
              </div>

              <label className="space-y-2 text-sm">
                <span className="text-slate-300">Niche spotlight</span>
                <input
                  value={input.niche}
                  onChange={(event) => handleChange("niche", event.target.value)}
                  placeholder="e.g. AI productivity experiments"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-base text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
                  required
                />
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-300">Core audience</span>
                <input
                  value={input.audience}
                  onChange={(event) =>
                    handleChange("audience", event.target.value)
                  }
                  placeholder="e.g. ambitious solopreneurs"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-base text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
                  required
                />
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-300">Tone override</span>
                <div className="grid grid-cols-2 gap-2">
                  {toneChoices.map((choice) => (
                    <button
                      key={choice.value}
                      type="button"
                      onClick={() => handleChange("tone", choice.value)}
                      className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                        input.tone === choice.value
                          ? "border-blue-400 bg-blue-500/20 text-blue-100"
                          : "border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-300">Primary mission</span>
                <div className="grid grid-cols-2 gap-2">
                  {goalChoices.map((choice) => (
                    <button
                      key={choice.value}
                      type="button"
                      onClick={() => handleChange("goal", choice.value)}
                      className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                        input.goal === choice.value
                          ? "border-orange-300 bg-orange-500/20 text-orange-100"
                          : "border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-300">Format focus</span>
                <div className="grid grid-cols-3 gap-2">
                  {focusChoices.map((choice) => (
                    <button
                      key={choice.value}
                      type="button"
                      onClick={() => handleChange("focus", choice.value)}
                      className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                        input.focus === choice.value
                          ? "border-emerald-300 bg-emerald-500/20 text-emerald-100"
                          : "border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </label>

              <label className="space-y-2 text-sm">
                <span className="text-slate-300">Signature differentiator</span>
                <textarea
                  value={input.differentiator}
                  onChange={(event) =>
                    handleChange("differentiator", event.target.value)
                  }
                  placeholder="What makes this channel impossible to copy?"
                  rows={3}
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-base text-white outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
                />
              </label>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-3 text-base font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-blue-400/60 disabled:cursor-wait disabled:opacity-70"
              >
                {isGenerating ? "Calibrating viral engine..." : "Generate Playbook"}
              </button>

              <p className="text-xs text-slate-500">
                Trained on top performing creator breakdowns, retention science,
                and thumb-stopping creative patterns.
              </p>
            </form>

            <section className="space-y-6">
              <div className="rounded-3xl border border-slate-800/60 bg-slate-950/70 p-8 shadow-2xl shadow-blue-900/40 backdrop-blur">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold text-white">
                    {outlineHeadline}
                  </h2>
                  <span className="rounded-full border border-blue-400/40 bg-blue-500/20 px-3 py-1 text-xs font-medium uppercase tracking-widest text-blue-100">
                    Viral Sprint Mode
                  </span>
                </div>

                {plan ? (
                  <div className="mt-8 space-y-10">
                    <ResultsGrid plan={plan} />
                  </div>
                ) : (
                  <div className="mt-8 space-y-4 text-sm text-slate-300">
                    <p>
                      Feed the agent above. You&apos;ll get instant titles,
                      hooks, thumbnails, scripts, Shorts flywheels, retention
                      gambits, and collaborator plays tuned to explode the feed.
                    </p>
                    <p className="text-slate-400">
                      Need inspiration? Hit “Load Viral Preset” to see a ready
                      to deploy breakout plan.
                    </p>
                    <ul className="grid gap-3 rounded-2xl border border-slate-800/60 bg-slate-900/70 p-4 text-xs text-slate-300 sm:grid-cols-2">
                      <li>⚡ Hook pacing &amp; retention science baked in</li>
                      <li>🎯 Positioning tuned to your audience obsession</li>
                      <li>🧪 Shorts lab to test, learn, and loop momentum</li>
                      <li>🤝 Built-in collab angles for rapid reach stacking</li>
                    </ul>
                  </div>
                )}
              </div>

              {plan && (
                <div className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-sm text-emerald-100">
                  <h3 className="text-lg font-semibold text-emerald-50">
                    Launch Checklist
                  </h3>
                  <ol className="mt-4 space-y-2 text-emerald-100">
                    <li>1. Record flagship storyline + pull hero B-roll.</li>
                    <li>2. Slice Shorts from the script outline beats.</li>
                    <li>3. Ship thumbnail concepts to design sprint.</li>
                    <li>
                      4. Schedule the posting cadence and prep comment triggers.
                    </li>
                  </ol>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-slate-800/60 bg-slate-900/60 p-5">
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {subtitle ? (
          <p className="text-xs uppercase tracking-[0.3em] text-blue-200/60">
            {subtitle}
          </p>
        ) : null}
      </div>
      <div className="space-y-3 text-sm text-slate-200">{children}</div>
    </div>
  );
}

function ResultsGrid({ plan }: { plan: ViralVideoPlan }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <SectionShell title="Viral Drivers" subtitle="Positioning DNA">
        <ul className="space-y-2">
          {plan.viralDrivers.map((driver) => (
            <li
              key={driver}
              className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-blue-100"
            >
              {driver}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Title Experiments" subtitle="Click Magnet Lab">
        <ul className="space-y-2">
          {plan.titleOptions.map((title) => (
            <li
              key={title}
              className="rounded-lg border border-purple-400/20 bg-purple-500/10 px-3 py-2 text-purple-100"
            >
              {title}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Hook Openers" subtitle="Feed Stopper">
        <ul className="space-y-2">
          {plan.hookOptions.map((hook) => (
            <li
              key={hook}
              className="rounded-lg border border-pink-400/20 bg-pink-500/10 px-3 py-2 text-pink-100"
            >
              {hook}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Thumbnail Concepts" subtitle="Scroll Arrestor">
        <ul className="space-y-2">
          {plan.thumbnailConcepts.map((concept) => (
            <li
              key={concept}
              className="rounded-lg border border-amber-400/20 bg-amber-500/10 px-3 py-2 text-amber-100"
            >
              {concept}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Script Blueprint" subtitle="Hero Narrative">
        <ul className="space-y-2">
          {plan.scriptOutline.map((beat) => (
            <li
              key={beat.label}
              className="rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-slate-200"
            >
              <span className="block text-xs uppercase tracking-[0.25em] text-slate-400">
                {beat.label}
              </span>
              <span>{beat.beat}</span>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Retention Gambits" subtitle="Watch Time Engine">
        <ul className="space-y-2">
          {plan.retentionGambits.map((move) => (
            <li
              key={move}
              className="rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-3 py-2 text-emerald-100"
            >
              {move}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Shorts Lab" subtitle="Momentum Flywheel">
        <ul className="space-y-2">
          {plan.shortsIdeas.map((idea) => (
            <li
              key={idea}
              className="rounded-lg border border-sky-400/20 bg-sky-500/10 px-3 py-2 text-sky-100"
            >
              {idea}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Call-to-Action Stack" subtitle="Conversion Sparks">
        <ul className="space-y-2">
          {plan.callToActions.map((cta) => (
            <li
              key={cta}
              className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-3 py-2 text-indigo-100"
            >
              {cta}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Production Stack" subtitle="Execution Boosters">
        <ul className="space-y-2">
          {plan.productionStack.map((booster) => (
            <li
              key={booster}
              className="rounded-lg border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-rose-100"
            >
              {booster}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Collab Radar" subtitle="Network Lift">
        <ul className="space-y-2">
          {plan.collaboratorPitches.map((pitch) => (
            <li
              key={pitch}
              className="rounded-lg border border-lime-400/20 bg-lime-500/10 px-3 py-2 text-lime-100"
            >
              {pitch}
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Posting Cadence" subtitle="Release Tempo">
        <ul className="space-y-2">
          {plan.postingPlan.map((drop) => (
            <li
              key={drop.day}
              className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-slate-200"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {drop.day}
              </span>
              <span className="text-right text-sm">{drop.drop}</span>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell title="Description + Tags" subtitle="Algorithm Fuel">
        <div className="space-y-2">
          <pre className="whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3 text-xs leading-relaxed text-slate-200">
            {plan.description}
          </pre>
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            {plan.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
