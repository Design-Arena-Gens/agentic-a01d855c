export type FormatFocus = "long-form" | "shorts" | "both";

export interface AgentInput {
  niche: string;
  audience: string;
  tone: "educational" | "entertaining" | "inspiring" | "edgy";
  goal: "subscribers" | "authority" | "monetization" | "community";
  focus: FormatFocus;
  differentiator: string;
}

export interface ViralVideoPlan {
  headline: string;
  viralDrivers: string[];
  titleOptions: string[];
  hookOptions: string[];
  thumbnailConcepts: string[];
  scriptOutline: { label: string; beat: string }[];
  shortsIdeas: string[];
  callToActions: string[];
  postingPlan: { day: string; drop: string }[];
  productionStack: string[];
  collaboratorPitches: string[];
  retentionGambits: string[];
  description: string;
  tags: string[];
}

const formatTagline: Record<FormatFocus, string> = {
  "long-form": "Authority-driven flagship episodes",
  shorts: "Daily Shorts flywheel",
  both: "Omni-channel narrative runway",
};

const toneDescriptors = {
  educational: ["no-fluff insights", "framework breakdowns", "data-backed proof"],
  entertaining: ["pattern interrupts", "story arcs", "humor beats"],
  inspiring: ["future pacing", "underdog energy", "purpose-driven storytelling"],
  edgy: ["unfiltered takes", "myth busting", "contrarian angles"],
} satisfies Record<AgentInput["tone"], string[]>;

const viralTriggers = [
  "challenge status quo",
  "unlock secret workflow",
  "transform in real-time",
  "show before/after proof",
  "anchor to current trend",
  "spotlight human story",
  "quantify massive upside",
  "promise fast execution",
];

const ctAs = [
  "Comment the exact moment you felt goosebumps",
  "DM this to the friend who needs the win today",
  "Drop 🚀 if you're in for the challenge",
  "Save this so you don't forget step three",
  "Join 10k+ insiders getting the uncut breakdown",
  "Use this sound in your remix and tag me",
];

const productionBoosters = [
  "Frame the hook with hard cuts + on-screen captions",
  "Use hyper-lapse B-roll to compress setup friction",
  "Layer kinetic typography for data beats",
  "Cut in Duo-camera reactions for emotional spikes",
  "Embed social proof overlays within 12 seconds",
  "Color-grade to punch saturation on hero moments",
  "Leverage AI voice clone for trailerized micro-hooks",
];

const retentionStacks = [
  "Tease the payoff twice before reveal",
  "Seed a cliffhanger micro-story in chapter two",
  "Answer the most polarizing question at 70%",
  "Drop a visual pattern interrupt every 8 seconds",
  "Stack jump-cut montage right before CTA",
  "Loop back to the cold open image in the finale",
];

const collaboratorProfiles = [
  "an emerging creator with explosive Shorts momentum",
  "a niche subject-matter expert hungry for reach",
  "a community leader sitting on untold stories",
  "a power user who lives in the comments",
  "a micro-celebrity with complementary audience overlap",
  "a data analyst with viral charts ready to unpack",
];

function pick<T>(arr: readonly T[], count: number): T[] {
  const pool = [...arr];
  const picks: T[] = [];
  while (picks.length < count && pool.length) {
    const index = Math.floor(Math.random() * pool.length);
    picks.push(pool.splice(index, 1)[0]);
  }
  return picks;
}

export function generateViralPlan(input: AgentInput): ViralVideoPlan {
  const niche = input.niche.trim();
  const angle =
    input.differentiator.trim() ||
    `the ${input.tone} creator who actually executes`;

  const viralDrivers = [
    formatTagline[input.focus],
    ...pick(toneDescriptors[input.tone], 2),
    `obsessed with ${input.goal} wins`,
  ];

  const titleStems = [
    `The ${niche} playbook nobody is using`,
    `I tried the wildest ${niche} experiment for 7 days`,
    `From zero to viral in ${niche}: the system`,
    `${niche} secrets ${input.audience} can't ignore`,
    `This ${angle} flips ${niche} upside down`,
  ];

  const hookOptions = [
    `Stop scrolling — ${niche} will never look the same after this.`,
    `You're wasting 80% of your ${niche} potential without this.`,
    `Watch me inject ${angle} into a viral ${input.focus} machine.`,
    `If you're a ${input.audience}, this unlocks instant momentum.`,
    `I asked the top ${niche} minds one question and stitched the answers.`,
  ];

  const thumbnailConcepts = [
    `${niche.toUpperCase()} vs. REALITY split panel`,
    `Bold "${
      input.goal === "monetization" ? "$1M Blueprint" : "GO VIRAL"
    }" stamp + shocked reaction`,
    `Massive arrow pointing at surprising metric dashboard`,
    `Blueprint schematic overlaying you in action`,
    `Cinematic wide shot + oversized text "${angle.toUpperCase()}"`,
  ];

  const scriptOutline = [
    {
      label: "Cold Open",
      beat: `Smash-cut into the wildest ${niche} moment, then freeze frame.`,
    },
    {
      label: "High-Stakes Hook",
      beat: `Promise ${input.audience} a ${input.goal} breakthrough in 15 seconds.`,
    },
    {
      label: "Credibility Burst",
      beat: `Flash past wins + quick proof of the ${angle}.`,
    },
    {
      label: "Core Framework",
      beat: `Drop 3-step viral engine: Trigger, Tension, Transformation.`,
    },
    {
      label: "Social Proof Spike",
      beat: `Cut to live reactions / user results montage.`,
    },
    {
      label: "Future Pace",
      beat: `Paint the unstoppable outcome once they implement.`,
    },
    {
      label: "Call To Adventure",
      beat: `Issue a shareable challenge tailored for ${input.audience}.`,
    },
  ];

  const shortsIdeas = [
    `Rapid-fire myths about ${niche} with green-screen receipts.`,
    `POV: ${angle} giving you the exact hook that exploded.`,
    `Countdown of ${pick(viralTriggers, 1)[0]} moments in ${niche}.`,
    `Duet reacting to the most viral ${niche} clip this week.`,
    `30-second teardown of a ${input.goal} win from the community.`,
  ];

  const postingDays = ["Monday", "Wednesday", "Friday", "Saturday", "Sunday"];
  const postingPlan = postingDays.slice(0, 4).map((day, index) => ({
    day,
    drop:
      index % 2 === 0
        ? `Premiere long-form anchor + clip 2 Shorts`
        : `Stack 3 Shorts + go live for 12 minutes`,
  }));

  const collaboratorPitches = pick(collaboratorProfiles, 3).map(
    (profile, index) =>
      `Pitch ${profile} on a ${
        input.focus === "shorts" ? "loopable challenge" : "deep-dive docu-short"
      } — position it as Episode ${index + 1} of the Momentum series.`,
  );

  const retentionGambits = pick(retentionStacks, 3);

  const description = [
    `This is the ${niche} execution play built for ${input.audience}.`,
    `You get ${viralDrivers.join(", ")} plus ${pick(viralTriggers, 2).join(
      " & ",
    )}.`,
    `👇 Resources mentioned + bonus assets in the pinned comment.`,
  ].join("\n");

  const tags = [
    niche.replace(/\s+/g, ""),
    `${niche.split(" ")[0] || niche}Tips`,
    `${input.goal}Wins`,
    `${input.focus === "shorts" ? "Shorts" : "YouTube"}Strategy`,
    `CreatorEconomy`,
    `ViralContent`,
  ];

  return {
    headline: `${angle} • ${formatTagline[input.focus]}`,
    viralDrivers,
    titleOptions: pick(titleStems, 4),
    hookOptions,
    thumbnailConcepts,
    scriptOutline,
    shortsIdeas,
    callToActions: pick(ctAs, 3),
    postingPlan,
    productionStack: pick(productionBoosters, 5),
    collaboratorPitches,
    retentionGambits,
    description,
    tags,
  };
}
