export type Project = {
  slug: string;
  title: string;
  oneLine: string;
  problem: string;
  role: string;
  timeline: string;
  tools: string;
  type: string;
  methods: string[];
  outcome: string;
  image: string;
  tags: string[];
  accent: string;
  challenge: string;
  whyItMatters: string[];
  systemModel: Array<{ label: string; detail: string }>;
  decisions: Array<{ title: string; problem: string; decision: string; rationale: string; tradeoff: string }>;
  walkthrough: Array<{ title: string; does: string; addresses: string; changed: string }>;
  research: {
    goals: string;
    method: string;
    findings: string[];
    response: string;
  };
  reflection: string[];
};

export const projects: Project[] = [
  {
    slug: "time-anchor",
    title: "Time Anchor",
    oneLine: "Adaptive execution-support planner for neurodivergent users.",
    problem:
      "Most planners assume that once a plan exists, the user can execute it. Time Anchor explores what a planner should do when attention, energy, transitions, and recovery change throughout the day.",
    role: "Product strategy, UX systems, interaction design, SwiftUI prototype",
    timeline: "Graduate portfolio project, 2026",
    tools: "SwiftUI, Figma, behavioral modeling, usability critique",
    type: "Working iOS prototype",
    methods: ["Systems modeling", "Scenario design", "Prototype logic", "UX critique"],
    outcome:
      "A working adaptive planning prototype with anchored day structure, capacity check-ins, reminders, correction learning, and scenario-based demo materials.",
    image: "/projects/time-anchor-hero.png",
    tags: ["UX Systems", "Cognitive Support", "SwiftUI", "Adaptive Logic"],
    accent: "green",
    challenge: "How might a planner reduce execution friction instead of simply organizing information?",
    whyItMatters: [
      "Users do not just forget tasks; they lose the ability to start, switch, recover, or choose the next move under pressure.",
      "Transitions and recovery periods are often where a plan collapses, even when the calendar is accurate.",
      "Static plans punish variable capacity. The useful system is the one that adapts without making users decode the adaptation."
    ],
    systemModel: [
      { label: "Observe", detail: "Missed starts, ignored cues, calendar pressure, capacity check-ins, and health context." },
      { label: "Infer", detail: "Drift risk, overload pressure, transition friction, recovery need, and commitment pressure." },
      { label: "Intervene", detail: "Cue adjustment, anchors, simplified plan modes, transition support, and recovery mode." },
      { label: "Learn", detail: "Update reminder timing, support tone, event relevance, and future anchor behavior." }
    ],
    decisions: [
      {
        title: "Use anchors instead of a flat task list",
        problem: "A long task list increases ambiguity when the user is already overloaded.",
        decision: "Group the day into meaningful execution blocks such as morning setup, focus, recovery, and shutdown.",
        rationale: "Users often need to know what mode they are in before they can decide what task comes next.",
        tradeoff: "Less granular than a full calendar, but easier to act on during high-friction moments."
      },
      {
        title: "Separate events from tasks",
        problem: "Imported calendar events can become fake tasks if the interface treats everything as the same object.",
        decision: "Keep fixed commitments visually and semantically distinct from executable work.",
        rationale: "The system should protect what cannot move while reducing pressure around what can change.",
        tradeoff: "The data model has to carry more source context, but the user gets a clearer day map."
      },
      {
        title: "Make explanations optional",
        problem: "Adaptive logic can create more cognitive load if every reason is visible at once.",
        decision: "Lead with Now, Next, and Day Map; move system reasoning into a secondary Why layer.",
        rationale: "The interface should help the user act first and understand the system when they need to.",
        tradeoff: "Some intelligence is less visible, so trust has to be built through consistency and recoverable choices."
      }
    ],
    walkthrough: [
      {
        title: "Support profile",
        does: "Captures support preferences, neurotype context, reminder posture, and sensory cue preferences.",
        addresses: "Avoids treating neurodivergence as one default mode.",
        changed: "The framing moved from diagnosis-first to support-pattern-first."
      },
      {
        title: "Capacity check-in",
        does: "Lets the user update energy, stress, sensory load, transition friction, and recovery need.",
        addresses: "Gives the planner a way to respond when the day no longer matches the original plan.",
        changed: "Manual check-ins stayed first-class so the concept does not depend on wearable data."
      },
      {
        title: "Today execution surface",
        does: "Prioritizes what is happening now, what is next, and what the day is asking from the user.",
        addresses: "Reduces the uncertainty of deciding where attention should go.",
        changed: "The hierarchy was tightened around Now / Next / Day Map / Why after critique."
      },
      {
        title: "Correction learning",
        does: "Uses edits and feedback to influence future anchor names, task placement, event relevance, and support suppression.",
        addresses: "Prevents the app from repeating patterns the user has already corrected.",
        changed: "Corrections became structured planning signals rather than isolated UI edits."
      }
    ],
    research: {
      goals:
        "Evaluate whether the concept reads as execution support rather than another calendar, and whether adaptive logic can remain understandable.",
      method:
        "Prototype critique, scenario review, persona walkthroughs, and implementation-level regression checks against planner behavior.",
      findings: [
        "The strongest product story is adaptive execution support, not task storage.",
        "Events and tasks must remain separate or the planner becomes noisy.",
        "The day's main action needs to be visible before support copy or explanation."
      ],
      response:
        "The case study and prototype now emphasize anchored day structure, a clearer Now/Next hierarchy, and correction-driven planning behavior."
    },
    reflection: [
      "The strongest part of Time Anchor is the reframing: planning is not finished when the schedule is created.",
      "The next iteration should test whether users trust adaptive changes when the explanation is available but not forced.",
      "Designing for cognitive variability requires restraint; too much visible intelligence can become another task."
    ]
  },
  {
    slug: "nicu-for-u",
    title: "NICU For U",
    oneLine: "Parent-facing support system for navigating NICU uncertainty.",
    problem:
      "Parents in the NICU face dense medical information, emotional stress, and constant uncertainty about what is happening now and what comes next.",
    role: "UX research, information architecture, service concept, prototype direction",
    timeline: "Graduate UX project",
    tools: "Figma, journey mapping, personas, information architecture",
    type: "Concept prototype",
    methods: ["Parent journey mapping", "Content hierarchy", "Support flows"],
    outcome:
      "A parent-support concept organized around understandable updates, next-step clarity, and emotional load reduction.",
    image: "/projects/nicu-personas.png",
    tags: ["Health UX", "Information Architecture", "Parent Support"],
    accent: "blue",
    challenge: "How might a NICU support system help parents understand uncertainty without overwhelming them?",
    whyItMatters: [
      "The NICU is emotionally intense and information-dense.",
      "Parents need clarity without being forced to interpret clinical systems alone.",
      "Support must balance practical information with emotional safety."
    ],
    systemModel: [
      { label: "Orient", detail: "Explain where the baby is in the care journey." },
      { label: "Translate", detail: "Make updates, terms, and next steps understandable." },
      { label: "Support", detail: "Provide practical parent actions and reassurance." },
      { label: "Connect", detail: "Help families know who to ask and when." }
    ],
    decisions: [
      {
        title: "Lead with parent questions",
        problem: "Clinical structures do not match the way stressed parents seek information.",
        decision: "Frame content around what parents are trying to understand or do.",
        rationale: "A support product should reduce translation work.",
        tradeoff: "The system needs careful clinical review before real deployment."
      }
    ],
    walkthrough: [
      {
        title: "Parent personas",
        does: "Defines different family needs and information burdens.",
        addresses: "Prevents the concept from assuming one universal NICU parent experience.",
        changed: "The structure prioritizes emotional context alongside informational needs."
      }
    ],
    research: {
      goals: "Clarify parent needs during uncertain NICU moments.",
      method: "Persona development, journey mapping, and support-flow critique.",
      findings: ["Parents need orientation, translation, and next-step clarity."],
      response: "The project frames NICU support as a layered information architecture problem."
    },
    reflection: [
      "The strongest next step would be clinical stakeholder review and parent feedback.",
      "The product should be careful about what it explains, what it escalates, and what it leaves to care teams."
    ]
  },
  {
    slug: "sizecompare",
    title: "SizeCompare",
    oneLine: "Clothing fit prototype that helps users interpret sizing through body-based comparison.",
    problem:
      "Sizing charts ask users to translate abstract numbers into fit expectations. SizeCompare tests whether body-based comparison can make size selection easier to understand.",
    role: "UX design, Unity prototype, study design, analysis",
    timeline: "Graduate HCI project, 2026",
    tools: "Unity, C#, Blender, usability testing, statistical analysis",
    type: "Interactive Unity prototype",
    methods: ["Prototype build", "A/B study", "Fit feedback modeling"],
    outcome:
      "A Unity prototype and comparative study showing similar completion time with higher app confidence and lower reported difficulty in the refreshed no-accuracy analysis.",
    image: "/projects/sizecompare-results.png",
    tags: ["Fit UX", "Unity Prototype", "Usability Testing"],
    accent: "amber",
    challenge: "How might sizing guidance move from chart interpretation to body-based fit understanding?",
    whyItMatters: [
      "Sizing failures are often interpretation failures, not just missing measurements.",
      "Users need to understand fit tradeoffs, not only receive a size label.",
      "A body-based preview can make abstract garment dimensions easier to reason about."
    ],
    systemModel: [
      { label: "Measure", detail: "Collect user body inputs through onboarding." },
      { label: "Recommend", detail: "Map body profile to hoodie size guidance." },
      { label: "Preview", detail: "Show fit through a Unity garment prototype." },
      { label: "Evaluate", detail: "Compare task time, confidence, and difficulty against chart-based selection." }
    ],
    decisions: [
      {
        title: "Keep garment shape authored",
        problem: "Procedural garment grading kept improving one body region while breaking another.",
        decision: "Use authored hoodie shape inputs and let Unity own runtime skinning.",
        rationale: "The stable prototype path matters more than clever geometry code.",
        tradeoff: "More asset preparation, but a more reliable user-facing fit preview."
      }
    ],
    walkthrough: [
      {
        title: "Measurement onboarding",
        does: "Collects enough body information to generate a fit recommendation.",
        addresses: "Moves users away from interpreting a static chart alone.",
        changed: "The runtime path was stabilized around fixed hoodie prefabs and blend-shape switching."
      },
      {
        title: "Study comparison",
        does: "Compares chart-based selection against the AR/Unity app flow.",
        addresses: "Tests whether the prototype improves decision quality and confidence.",
        changed: "The current analysis excludes Accuracy per the final study rerun."
      }
    ],
    research: {
      goals: "Compare size-selection performance and confidence between a chart and the app prototype.",
      method: "Small A/B usability study with task time, confidence, and difficulty measures.",
      findings: [
        "TaskTime: chart 24.81s vs app 21.43s in the refreshed analysis.",
        "Confidence: chart 5.43 vs app 6.00.",
        "Difficulty: chart 3.57 vs app 2.86."
      ],
      response: "The portfolio framing treats the results as exploratory evidence, not a universal claim."
    },
    reflection: [
      "The study is small, but the artifact shows end-to-end product thinking from sizing logic to evaluation.",
      "The strongest next step is tightening the garment visual fidelity and rerunning with a larger sample."
    ]
  },
  {
    slug: "ac-origins-onboarding",
    title: "AC Origins Onboarding Redesign",
    oneLine: "Onboarding redesign addressing negative transfer from older game control schemas.",
    problem:
      "Players coming from older Assassin's Creed titles can carry control expectations into Origins, creating early combat friction and misreads.",
    role: "Game UX research, telemetry analysis, onboarding redesign",
    timeline: "Graduate HCI project, 2026",
    tools: "Gameplay analysis, input logging, study overlays, comparative analysis",
    type: "Research-backed redesign concept",
    methods: ["Input-pattern analysis", "Usability testing", "Onboarding critique"],
    outcome:
      "A redesigned onboarding direction focused on helping players rebuild combat expectations instead of assuming transfer from older titles.",
    image: "/projects/ac-origins-study.png",
    tags: ["Game UX", "Onboarding", "Usability Testing"],
    accent: "red",
    challenge: "How might onboarding reduce negative transfer when a franchise changes its core control model?",
    whyItMatters: [
      "Returning players do not arrive neutral; they bring learned control patterns.",
      "Early combat friction can feel like player failure when it is actually schema conflict.",
      "Onboarding has to teach the new model while acknowledging old habits."
    ],
    systemModel: [
      { label: "Prime", detail: "Identify the player's likely legacy expectations." },
      { label: "Interrupt", detail: "Surface where the new control model differs." },
      { label: "Practice", detail: "Give controlled repetition before pressure rises." },
      { label: "Transfer", detail: "Move the player into live combat with clearer expectations." }
    ],
    decisions: [
      {
        title: "Teach the model shift explicitly",
        problem: "Legacy players may keep reaching for older face-button combat patterns.",
        decision: "Frame onboarding around the changed combat grammar, not isolated button prompts.",
        rationale: "Players need to understand the new system, not memorize a tooltip.",
        tradeoff: "More direct instruction, but less avoidable early confusion."
      }
    ],
    walkthrough: [
      {
        title: "Combat transition moment",
        does: "Identifies where legacy expectations clash with Origins controls.",
        addresses: "Targets the point where onboarding should intervene.",
        changed: "The redesign focuses on negative transfer rather than generic tutorial polish."
      }
    ],
    research: {
      goals: "Understand how previous Assassin's Creed control schemas affect Origins onboarding.",
      method: "Comparative input analysis, study overlays, and controller-pattern review.",
      findings: ["Origins shifts combat emphasis away from older face-button patterns."],
      response: "The redesign teaches the control-model change earlier and more deliberately."
    },
    reflection: [
      "The project is strongest when framed as transfer-aware onboarding.",
      "The next step would be testing revised tutorial beats against returning players."
    ]
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
