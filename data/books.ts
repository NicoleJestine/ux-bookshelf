export type Book = {
  number: string;
  slug: string;
  title: string;
  category: "Foundations" | "Research" | "Structure" | "UI" | "Systems" | "Accessibility" | "Strategy" | "Content" | "Technology";
  colors: [string, string, string];
  art: number;
  readTime: number;
  level: string;
  overview: string;
  introduction: string;
  principles: { title: string; body: string }[];
  bestPractices: string[];
  frameworks: { name: string; description: string }[];
  process: string[];
  example: { title: string; body: string; outcome: string };
  mistakes: string[];
  tools: string[];
  resources: string[];
  videos: string[];
  templates: string[];
  related: string[];
};

type BookInput = Omit<Book, "number" | "readTime" | "level" | "bestPractices" | "resources" | "videos" | "templates"> & Partial<Pick<Book, "readTime" | "level" | "bestPractices" | "resources" | "videos" | "templates">>;

const defaults = {
  readTime: 12,
  level: "All levels",
  bestPractices: [
    "Start with the decision the work needs to inform, then choose the method.",
    "Make assumptions visible and distinguish evidence from team opinion.",
    "Test the riskiest part early, document what changed, and share the reasoning.",
  ],
  resources: ["The Design of Everyday Things · Don Norman", "Nielsen Norman Group · Research articles", "Laws of UX · Jon Yablonski"],
  videos: ["Nielsen Norman Group · UX Conference talks", "Interaction Design Foundation · Topic overview"],
  templates: ["Decision canvas · Printable worksheet", "Practice checklist · Print-ready"],
};

const rawBooks: BookInput[] = [
  {
    slug: "ux-foundations", title: "UX Foundations", category: "Foundations", colors: ["#ff6a3d", "#f7c9b5", "#291711"], art: 1,
    overview: "The essential mental models behind useful, usable and meaningful products.",
    introduction: "User experience design is the practice of shaping how a product works, feels and fits into a person’s life. It connects user needs, business intent and technical reality. Strong foundations keep teams focused on outcomes rather than screens.",
    principles: [
      { title: "Begin with people", body: "Understand goals, context, constraints and existing behaviour before proposing a solution." },
      { title: "Make the system legible", body: "Help people predict what will happen, see what happened and recover when things go wrong." },
      { title: "Design the whole journey", body: "The experience includes discovery, waiting, support and failure, not only the happy-path interface." },
    ],
    frameworks: [
      { name: "Human-centred design", description: "An iterative cycle of understanding people, defining needs, creating ideas and evaluating solutions." },
      { name: "Double Diamond", description: "A model for diverging and converging across problem discovery and solution development." },
      { name: "Desirability, viability, feasibility", description: "Three lenses for balancing user value, sustainable value and delivery reality." },
    ],
    process: ["Frame the problem and the decision to be made.", "Study people, context and the current journey.", "Synthesize evidence into needs and opportunities.", "Explore multiple concepts before committing.", "Prototype the riskiest assumptions.", "Evaluate, refine and measure outcomes."],
    example: { title: "Reducing missed appointments", body: "A clinic team initially asked for a brighter reminder banner. Journey research revealed that patients often lacked transport certainty when booking. The solution paired reminders with simple rescheduling and transport guidance.", outcome: "The team addressed the real barrier instead of polishing the original request." },
    mistakes: ["Treating UX as the final visual layer.", "Equating stakeholder requests with validated user needs.", "Optimising one screen while ignoring the end-to-end journey."],
    tools: ["Journey maps", "Problem statements", "Low-fidelity prototypes"], related: ["human-centered-design", "usability-heuristics"],
  },
  {
    slug: "user-research", title: "User Research", category: "Research", colors: ["#c6ff45", "#194d3a", "#10281f"], art: 2,
    overview: "Plan ethical research, uncover behaviour and turn evidence into better product decisions.",
    introduction: "User research reduces uncertainty. It is not a ceremonial step or a source of quotes. Its value lies in changing what a team believes, prioritises or builds through credible evidence about real people and contexts.",
    principles: [
      { title: "Research a decision", body: "Every study should connect to a question the team can act on." },
      { title: "Behaviour over claims", body: "What people do in context is often more reliable than what they predict they would do." },
      { title: "Protect participants", body: "Use informed consent, collect only necessary data and handle sensitive information responsibly." },
    ],
    bestPractices: ["Write learning goals before choosing a method.", "Recruit for relevant behaviours and contexts, not only demographics.", "Separate observations, interpretations and recommendations during synthesis."],
    frameworks: [
      { name: "Generative vs evaluative", description: "Generative research finds needs and opportunities; evaluative research tests how a proposed solution performs." },
      { name: "Attitudinal vs behavioural", description: "A useful distinction between what people say and what they actually do." },
      { name: "Research triangulation", description: "Combine methods or data sources to test whether an insight holds from more than one angle." },
    ],
    process: ["Align on the decision and learning goals.", "Choose a proportionate method and participant profile.", "Prepare a neutral guide and consent process.", "Run sessions and capture evidence consistently.", "Synthesize patterns, tensions and outliers.", "Share implications, confidence and open questions."],
    example: { title: "Finding a health programme again", body: "Interviews and task observation showed members could activate a programme from a prompt but could not find it later. The issue was information scent and placement, not motivation.", outcome: "The evidence redirected the roadmap from more reminders to clearer navigation and persistent entry points." },
    mistakes: ["Asking leading questions that reveal the desired answer.", "Calling five convenient colleagues a representative sample.", "Reporting quotes without patterns, confidence or implications."],
    tools: ["Dovetail", "Lookback", "Maze", "UserZoom"], resources: ["Just Enough Research · Erika Hall", "Interviewing Users · Steve Portigal", "Think Like a UX Researcher · David Travis & Philip Hodgson"], templates: ["Research plan", "Discussion guide", "Consent script", "Insight repository card"], related: ["ux-metrics-analytics", "prototyping"],
  },
  {
    slug: "information-architecture", title: "Information Architecture", category: "Structure", colors: ["#f6d84a", "#3169a8", "#13243a"], art: 3,
    overview: "Organise content and navigation so people can understand where they are and where to go next.",
    introduction: "Information architecture gives shape to complexity. It defines how content is grouped, labelled, connected and found. Good IA matches the user’s mental model closely enough to make movement through a product feel predictable.",
    principles: [
      { title: "Design for findability", body: "People need meaningful paths, labels and cues before they can use the content itself." },
      { title: "Offer more than one route", body: "Search, browse and contextual links support different goals and levels of familiarity." },
      { title: "Plan for growth", body: "A structure should absorb future content without collapsing into exceptions and duplicated categories." },
    ],
    frameworks: [
      { name: "Organisation, labelling, navigation, search", description: "Rosenfeld and Morville’s four interdependent systems for structuring information environments." },
      { name: "LATCH", description: "Location, Alphabet, Time, Category and Hierarchy provide common ways to organise information." },
      { name: "Object-oriented UX", description: "Model the objects people care about, their attributes, relationships and actions." },
    ],
    process: ["Inventory content and user goals.", "Model core objects and relationships.", "Draft multiple organisation schemes.", "Test grouping through open or closed card sorting.", "Validate findability with tree testing.", "Define navigation, labels and governance rules."],
    example: { title: "Reframing a benefits portal", body: "A portal organised around internal departments forced members to know company structure. Research showed they thought in goals such as ‘claim’, ‘find care’ and ‘manage cover’.", outcome: "A task-based hierarchy shortened paths and reduced dependence on search." },
    mistakes: ["Mirroring the organisation chart.", "Using vague labels such as ‘More’ for unrelated destinations.", "Validating only with people already familiar with the product."],
    tools: ["Optimal Workshop", "FigJam", "Miro", "Screaming Frog"], resources: ["Information Architecture for the Web and Beyond · Rosenfeld, Morville & Arango", "How to Make Sense of Any Mess · Abby Covert"], related: ["ux-writing", "interaction-design"],
  },
  {
    slug: "interaction-design", title: "Interaction Design", category: "UI", colors: ["#ff91bd", "#681854", "#2a0d25"], art: 4,
    overview: "Shape clear, responsive conversations between people and digital products.",
    introduction: "Interaction design defines how a product responds over time. It covers controls, states, feedback, transitions and recovery. The goal is not more motion or novelty, but a coherent conversation people can understand and control.",
    principles: [
      { title: "Show system status", body: "Feedback should make outcomes and progress visible at the moment people need it." },
      { title: "Preserve control", body: "Support cancel, undo and safe exploration wherever actions have meaningful consequences." },
      { title: "Use familiar mappings", body: "Controls, movement and results should align with learned expectations and spatial logic." },
    ],
    frameworks: [
      { name: "Norman’s action cycle", description: "Bridge the gulfs of execution and evaluation between a person’s goal and the system’s state." },
      { name: "Four dimensions of interaction", description: "Words, visual representations, physical objects or space, and time shape the interaction together." },
      { name: "State model", description: "Map default, hover, focus, active, loading, success, empty, error and disabled states explicitly." },
    ],
    process: ["Define the user goal and task trigger.", "Map the complete state model.", "Sketch the interaction flow and alternatives.", "Prototype timing, feedback and edge cases.", "Test comprehension and recovery.", "Document behaviour and motion for implementation."],
    example: { title: "A safer medicine schedule", body: "A schedule editor originally saved changes immediately. Introducing review, conflict feedback and undo reduced fear around adjusting a high-stakes routine.", outcome: "The interaction became both faster for confident users and safer for uncertain users." },
    mistakes: ["Designing only the ideal state.", "Using animation that delays the task without explaining change.", "Hiding essential actions behind unfamiliar gestures."],
    tools: ["Figma", "ProtoPie", "Framer", "Principle"], related: ["prototyping", "visual-design"],
  },
  {
    slug: "visual-design", title: "Visual Design", category: "UI", colors: ["#6f5cff", "#d6ceff", "#17123e"], art: 5,
    overview: "Use hierarchy, typography, colour and composition to make meaning visible.",
    introduction: "Visual design is the organisation of attention. It helps people understand relationships, priority and action at a glance. A polished surface matters, but clarity and coherence are the real measures of quality.",
    principles: [
      { title: "Hierarchy before decoration", body: "Scale, weight, position and contrast should communicate what matters first." },
      { title: "Consistency with purpose", body: "Repeat patterns to build recognition, and vary them only when the meaning changes." },
      { title: "Restraint creates focus", body: "Every additional colour, style and element competes for limited attention." },
    ],
    frameworks: [
      { name: "Gestalt principles", description: "Proximity, similarity, continuity, closure and common region explain how people perceive groups." },
      { name: "Type scale and spacing system", description: "A limited, intentional set of values produces rhythm and predictable hierarchy." },
      { name: "Visual grammar", description: "Define repeatable rules for composition, imagery, colour, iconography and data display." },
    ],
    process: ["Clarify content hierarchy and reading order.", "Establish grid, type scale and spacing rhythm.", "Set colour roles and contrast requirements.", "Explore composition at key breakpoints.", "Review states, density and scanning.", "Validate accessibility and implementation fidelity."],
    example: { title: "Making progress scannable", body: "A health dashboard gave every metric equal visual weight. Grouping by goal, elevating the next action and muting supporting history made the screen easier to interpret.", outcome: "Hierarchy translated raw information into a clear next step." },
    mistakes: ["Using low contrast to make an interface feel minimal.", "Adding arbitrary one-off values instead of extending the system.", "Designing desktop first and treating mobile as a scaled-down canvas."],
    tools: ["Figma", "Adobe Illustrator", "Contrast checkers", "Browser DevTools"], resources: ["Refactoring UI · Adam Wathan & Steve Schoger", "The Elements of Typographic Style · Robert Bringhurst", "Grid Systems · Josef Müller-Brockmann"], related: ["design-systems", "accessibility-wcag"],
  },
  {
    slug: "design-systems", title: "Design Systems", category: "Systems", colors: ["#52d7d0", "#102f38", "#0d2228"], art: 6,
    overview: "Build shared foundations, components and governance that help teams deliver coherent products.",
    introduction: "A design system is a product for product teams. It combines principles, tokens, components, patterns, documentation and contribution practices. Its success is measured by adoption and better outcomes, not the size of the library.",
    principles: [
      { title: "Shared decisions at scale", body: "Encode repeated decisions so teams can focus their effort on product-specific problems." },
      { title: "System, not sticker sheet", body: "Components need behaviour, content, accessibility and implementation guidance." },
      { title: "Governance enables trust", body: "Clear ownership, releases and contribution paths keep design and code aligned." },
    ],
    frameworks: [
      { name: "Tokens → components → patterns", description: "Layer foundations into reusable parts and then meaningful product solutions." },
      { name: "Brad Frost’s atomic design", description: "A mental model for composing interfaces from small elements into larger structures." },
      { name: "Federated governance", description: "A core team stewards quality while product teams contribute domain expertise." },
    ],
    process: ["Audit repeated UI and implementation pain.", "Define principles, naming and token architecture.", "Prioritise high-use, high-friction components.", "Build design and code in parallel.", "Document behaviour, content and accessibility.", "Measure adoption, contribution and product impact."],
    example: { title: "Replacing inconsistent modal patterns", body: "An audit found multiple full-screen modal variants with conflicting close behaviour. A shared sheet pattern defined breakpoints, drag behaviour, focus management and dismissal rules.", outcome: "The system removed repeated debate while improving usability and implementation consistency." },
    mistakes: ["Building components without product team input.", "Measuring success only by component count.", "Allowing design assets and coded components to release independently."],
    tools: ["Figma Libraries", "Storybook", "Style Dictionary", "Chromatic"], resources: ["Design Systems · Alla Kholmatova", "Atomic Design · Brad Frost", "Design Systems Handbook · InVision"], templates: ["Component specification", "Contribution proposal", "Adoption scorecard"], related: ["visual-design", "accessibility-wcag"],
  },
  {
    slug: "accessibility-wcag", title: "Accessibility (WCAG)", category: "Accessibility", colors: ["#195bff", "#dbe7ff", "#071c52"], art: 7,
    overview: "Design equitable experiences that people can perceive, operate, understand and use robustly.",
    introduction: "Accessibility is a quality requirement and a civil right, not an optional audit at the end. WCAG provides testable criteria, while inclusive design extends the practice into research, language, product decisions and organisational habits.",
    principles: [
      { title: "Perceivable", body: "Information must be available through more than one sensory channel where needed." },
      { title: "Operable", body: "All functionality should work across keyboard, touch, voice and assistive technology." },
      { title: "Understandable and robust", body: "Interactions should be predictable and compatible with current and future user agents." },
    ],
    bestPractices: ["Include disabled people in research and usability testing.", "Design focus order, names, roles and states alongside the visual UI.", "Use automated checks for coverage, then manual and assistive-technology testing for quality."],
    frameworks: [
      { name: "WCAG POUR", description: "Perceivable, Operable, Understandable and Robust organise accessibility requirements." },
      { name: "Permanent, temporary, situational", description: "Microsoft’s inclusive design model shows how constraints can affect anyone in different contexts." },
      { name: "Shift-left accessibility", description: "Address requirements during discovery, design and development rather than after release." },
    ],
    process: ["Identify users, contexts and relevant conformance needs.", "Define accessible content and interaction requirements.", "Design keyboard, zoom, reflow and error states.", "Annotate semantics and expected announcements.", "Test with automated tools and manual methods.", "Include assistive-technology users and track remediation."],
    example: { title: "A form that supports recovery", body: "An application form relied on red outlines and showed errors only after submission. Inline text, an error summary, focus movement and persistent labels made issues perceivable and fixable.", outcome: "The improved pattern helped screen-reader, low-vision and cognitively overloaded users alike." },
    mistakes: ["Treating colour contrast as the whole of accessibility.", "Removing focus outlines for visual polish.", "Using ARIA to repair incorrect native HTML."],
    tools: ["axe DevTools", "Accessibility Insights", "VoiceOver", "NVDA", "Colour Contrast Analyser"], resources: ["W3C Web Content Accessibility Guidelines", "Inclusive Design for a Digital World · Regine Gilbert", "A Web for Everyone · Horton & Quesenbery"], videos: ["W3C WAI · Perspectives videos", "Deque University · Accessibility fundamentals"], templates: ["Accessibility annotation sheet", "Manual QA checklist", "Inclusive research plan"], related: ["design-systems", "interaction-design"],
  },
  {
    slug: "usability-heuristics", title: "Usability Heuristics", category: "Foundations", colors: ["#ff4f78", "#5e1426", "#2b0b14"], art: 8,
    overview: "Evaluate interfaces systematically using proven principles of usable interaction.",
    introduction: "A heuristic evaluation is an expert review against general usability principles. It is fast and useful for identifying likely problems, but it does not replace research with representative users or prove how frequently a problem occurs.",
    principles: [
      { title: "Visibility of status", body: "Keep people informed about what the system is doing through timely feedback." },
      { title: "Match the real world", body: "Use familiar concepts, language and sequences instead of internal system logic." },
      { title: "Prevent and recover", body: "Avoid predictable errors and provide clear, constructive recovery when they occur." },
    ],
    frameworks: [
      { name: "Nielsen’s ten heuristics", description: "Ten broad principles covering feedback, control, consistency, errors, recognition, flexibility and help." },
      { name: "Severity rating", description: "Prioritise findings by frequency, impact and persistence rather than personal preference." },
      { name: "Cognitive walkthrough", description: "Evaluate whether a new or infrequent user can discover and complete a task step by step." },
    ],
    process: ["Define target tasks, users and product scope.", "Select three to five independent evaluators where possible.", "Review each flow at least twice.", "Record the violated principle and evidence.", "Agree severity after independent review.", "Combine findings, remove duplicates and prioritise action."],
    example: { title: "Making upload progress visible", body: "A document upload showed no feedback for several seconds, prompting repeated taps. A progress state, file status and clear retry action addressed visibility and recovery.", outcome: "A heuristic finding identified the risk quickly, then usability testing validated the revised flow." },
    mistakes: ["Using heuristics as rigid rules without context.", "Assigning severity alone without product or user evidence.", "Calling an expert review a usability test."],
    tools: ["Heuristic scorecard", "Figma", "Issue tracker", "Screen recorder"], resources: ["10 Usability Heuristics · Jakob Nielsen", "Usability Inspection Methods · Nielsen & Mack"], templates: ["Heuristic evaluation workbook", "Severity matrix", "Findings readout"], related: ["ux-foundations", "accessibility-wcag"],
  },
  {
    slug: "design-thinking", title: "Design Thinking", category: "Strategy", colors: ["#ff8b2c", "#ffe0a6", "#45200b"], art: 1,
    overview: "Use collaborative divergence and convergence to tackle ambiguous problems.",
    introduction: "Design thinking is a way to explore uncertain problems through empathy, reframing, ideation and experimentation. Its value comes from learning and changing direction, not from performing five workshop stages in a fixed order.",
    principles: [
      { title: "Reframe before solving", body: "The initial brief often describes a requested output rather than the underlying problem." },
      { title: "Diverge deliberately", body: "Generate meaningfully different options before converging on a direction." },
      { title: "Learn by making", body: "A small prototype can expose assumptions faster than a long debate." },
    ],
    frameworks: [
      { name: "Empathise, define, ideate, prototype, test", description: "Stanford d.school’s flexible modes for human-centred problem solving." },
      { name: "Double Diamond", description: "Discover, define, develop and deliver across two cycles of divergence and convergence." },
      { name: "How Might We", description: "Turn a grounded insight into an opportunity that is broad enough to inspire multiple answers." },
    ],
    process: ["Gather evidence about people and the system.", "Synthesize tensions and reframe the challenge.", "Create focused opportunity questions.", "Generate distinct concepts individually and together.", "Select against explicit criteria.", "Prototype assumptions and test what must be true."],
    example: { title: "Beyond a loyalty dashboard", body: "A team asked for a better rewards dashboard. Reframing around ‘help members know what action is worth taking now’ led to concepts focused on guidance rather than balances.", outcome: "The team solved for decision support, not merely a more attractive summary." },
    mistakes: ["Running workshops without evidence or decision owners.", "Converging on the first feasible idea.", "Treating a linear diagram as the real product process."],
    tools: ["FigJam", "Miro", "Workshop canvases", "Prototype tools"], related: ["human-centered-design", "product-strategy"],
  },
  {
    slug: "ux-metrics-analytics", title: "UX Metrics & Analytics", category: "Research", colors: ["#96f06a", "#2f406f", "#17203a"], art: 2,
    overview: "Connect behaviour, perception and business outcomes with responsible measurement.",
    introduction: "UX measurement makes experience quality visible over time. Useful metrics connect behaviour and perception to a product decision, include a clear denominator and guard against local optimisation that harms the wider journey.",
    principles: [
      { title: "Measure an outcome", body: "Start with the behaviour or experience change that represents value, not the easiest event to track." },
      { title: "Pair what with why", body: "Analytics reveals patterns at scale; qualitative evidence helps explain the mechanisms behind them." },
      { title: "Protect against gaming", body: "Use guardrails and counter-metrics so a local improvement does not create hidden harm." },
    ],
    bestPractices: ["Define event, unit, denominator, segment and time window for every metric.", "Instrument critical journeys before launch and QA the data.", "Predefine decision thresholds to reduce post-hoc storytelling."],
    frameworks: [
      { name: "HEART", description: "Happiness, Engagement, Adoption, Retention and Task success connect UX goals to signals and metrics." },
      { name: "Goals–Signals–Metrics", description: "Translate a human-centred goal into observable signals and then operational measures." },
      { name: "Task success measures", description: "Completion, time, errors, efficiency and perceived ease quantify key aspects of usability." },
    ],
    process: ["Write the product and user outcome.", "Identify behaviours and perceptions that signal progress.", "Define primary, diagnostic and guardrail metrics.", "Create an instrumentation specification.", "Validate data quality and establish a baseline.", "Segment, interpret with research and decide."],
    example: { title: "Cleaner entry point or fewer completed actions?", body: "Two variants tested whether action cards belonged on a programme entry point. The plan paired click-through and task completion with comprehension, perceived focus and downstream discovery.", outcome: "The team avoided choosing the visually cleaner option without understanding behavioural cost." },
    mistakes: ["Using page views as a proxy for value.", "Reporting percentages without denominators or sample sizes.", "Optimising conversion while ignoring comprehension, trust or repeat use."],
    tools: ["Amplitude", "Mixpanel", "Google Analytics", "Hotjar", "SQL"], resources: ["Measuring the User Experience · Tullis & Albert", "Lean Analytics · Croll & Yoskovitz", "HEART framework · Google"], templates: ["Goals–Signals–Metrics canvas", "Event tracking plan", "Experiment scorecard"], related: ["user-research", "product-strategy"],
  },
  {
    slug: "prototyping", title: "Prototyping", category: "UI", colors: ["#ffcb3f", "#ee4a3f", "#3b100d"], art: 3,
    overview: "Make ideas tangible at the right fidelity to answer the next risky question.",
    introduction: "A prototype is an experiment, not a miniature finished product. Fidelity should match the question. Sketches support broad exploration, interactive flows test navigation, and coded prototypes investigate technical behaviour or realistic data.",
    principles: [
      { title: "Prototype a question", body: "Define what you need to learn before deciding what to build." },
      { title: "Spend fidelity carefully", body: "Extra polish can slow iteration and make weak concepts feel more convincing than the evidence warrants." },
      { title: "Include the edges", body: "Loading, empty, error and recovery states often contain the greatest interaction risk." },
    ],
    frameworks: [
      { name: "Looks like / works like", description: "Choose visual and functional fidelity independently based on the learning goal." },
      { name: "Wizard of Oz", description: "Simulate complex automation behind the scenes to test the user experience before building the system." },
      { name: "Critical assumption prototype", description: "Build only enough to test the belief most likely to invalidate the concept." },
    ],
    process: ["State the learning question and success signal.", "Choose the lowest sufficient fidelity.", "Map the path and critical states.", "Build a focused prototype.", "Pilot it before formal sessions.", "Test, capture evidence and decide what changes next."],
    example: { title: "Testing a drag-to-dismiss sheet", body: "A motion prototype explored how a mobile bottom sheet followed the finger, responded to velocity and returned to position when the dismiss threshold was not met.", outcome: "The team aligned on tactile behaviour before committing engineering effort." },
    mistakes: ["Building a full flow when one assumption is uncertain.", "Testing polished visuals when the question is information structure.", "Using prototype limitations as instructions participants must remember."],
    tools: ["Figma", "ProtoPie", "Framer", "Axure", "CodeSandbox"], resources: ["Prototyping · Todd Zaki Warfel", "Sprint · Knapp, Zeratsky & Kowitz"], templates: ["Prototype test plan", "State inventory", "Learning log"], related: ["interaction-design", "user-research"],
  },
  {
    slug: "ux-writing", title: "UX Writing", category: "Content", colors: ["#f1ede4", "#e62d56", "#28151a"], art: 4,
    overview: "Use clear, purposeful language to guide action, build trust and support recovery.",
    introduction: "UX writing is interface design with words. Labels, instructions, feedback and errors shape behaviour and trust. Good product language is concise because it is precise, not because important context has been removed.",
    principles: [
      { title: "Clear before clever", body: "People should understand meaning and consequence without decoding brand personality." },
      { title: "Write for the moment", body: "Language should answer the question a person has at that exact point in the journey." },
      { title: "Make actions specific", body: "Button labels should describe what happens next, especially when the consequence matters." },
    ],
    frameworks: [
      { name: "Conversation model", description: "Map what the user knows, asks and needs alongside how the product should respond." },
      { name: "Voice and tone matrix", description: "Keep the brand voice stable while adapting tone to context, risk and emotion." },
      { name: "Content hierarchy", description: "Layer title, explanation, action and supporting detail to support scanning and progressive disclosure." },
    ],
    process: ["Clarify the user goal and emotional context.", "Map the conversation and missing information.", "Draft several plain-language options.", "Review terminology and consistency.", "Test comprehension in the interface.", "Document reusable patterns and localisation needs."],
    example: { title: "Explaining a failed payment", body: "Replacing ‘Transaction error 104’ with the reason, whether money moved and two clear next steps turned a dead end into a recoverable state.", outcome: "Specific language reduced anxiety and repeat support contacts." },
    mistakes: ["Using vague buttons such as ‘Continue’ when consequences differ.", "Writing blame-oriented errors.", "Finalising copy outside the interface and available space."],
    tools: ["Figma", "Content style guide", "Readability tools", "Localisation preview"], resources: ["Strategic Writing for UX · Torrey Podmajersky", "Writing Is Designing · Metts & Welfle", "Microcopy · Kinneret Yifrah"], templates: ["Voice and tone matrix", "Error message formula", "Terminology inventory"], related: ["information-architecture", "accessibility-wcag"],
  },
  {
    slug: "product-strategy", title: "Product Strategy", category: "Strategy", colors: ["#1f2727", "#9fe88d", "#eefbe9"], art: 5,
    overview: "Connect customer value, business advantage and coherent choices about where to play.",
    introduction: "Product strategy is a set of choices that explains how a product will create value and win. It defines the problem space, target users, differentiated approach and measures of progress. A roadmap becomes useful only after those choices are clear.",
    principles: [
      { title: "Strategy requires trade-offs", body: "Choosing a direction means explicitly deciding what the product will not prioritise." },
      { title: "Solve a valuable problem", body: "The opportunity must matter to users and connect to a sustainable organisational outcome." },
      { title: "Sequence learning", body: "Roadmaps should retire uncertainty and unlock value, not simply list promised features." },
    ],
    frameworks: [
      { name: "Product strategy kernel", description: "A diagnosis, guiding policy and coherent actions turn ambition into an executable direction." },
      { name: "Opportunity Solution Tree", description: "Connect an outcome to customer opportunities, possible solutions and experiments." },
      { name: "Playing to Win", description: "Define winning aspiration, where to play, how to win, capabilities and management systems." },
    ],
    process: ["Understand the market, system and product evidence.", "Choose a target user and valuable problem space.", "Define the differentiated value proposition.", "Set an outcome and strategic guardrails.", "Map opportunities and test key assumptions.", "Sequence bets and revisit the strategy as evidence changes."],
    example: { title: "From feature parity to guided health action", body: "Instead of matching competitors dashboard for dashboard, a health product focused on helping members identify and complete the single most valuable next action.", outcome: "A clear strategic choice aligned research, content, navigation and metrics." },
    mistakes: ["Calling a feature roadmap a strategy.", "Targeting everyone to avoid an uncomfortable choice.", "Using a vision statement without a diagnosis or coherent actions."],
    tools: ["Opportunity Solution Trees", "Productboard", "Strategy canvas", "Assumption map"], resources: ["Good Strategy/Bad Strategy · Richard Rumelt", "Continuous Discovery Habits · Teresa Torres", "Playing to Win · Lafley & Martin"], templates: ["Strategy kernel", "Opportunity Solution Tree", "Assumption register"], related: ["jobs-to-be-done", "ux-metrics-analytics"],
  },
  {
    slug: "human-centered-design", title: "Human-Centered Design", category: "Foundations", colors: ["#2d57db", "#ffb5cf", "#13204d"], art: 6,
    overview: "Design with people through iterative learning, participation and attention to context.",
    introduction: "Human-centred design treats people as experts in their own lives. It investigates needs in context, includes affected communities in the process and iterates solutions using evidence. The approach also asks who benefits, who carries risk and who may be excluded.",
    principles: [
      { title: "Understand context of use", body: "Needs and behaviour are shaped by environment, tools, relationships, incentives and constraints." },
      { title: "Involve people throughout", body: "Participation should continue beyond initial discovery into evaluation and refinement." },
      { title: "Address the whole experience", body: "Consider service, policy, operations and support alongside the interface." },
    ],
    frameworks: [
      { name: "ISO 9241-210", description: "Principles and activities for human-centred design of interactive systems." },
      { name: "IDEO HCD", description: "Inspiration, ideation and implementation connect community insight to viable delivery." },
      { name: "Participatory design", description: "People affected by a product help shape priorities and solutions rather than serving only as test subjects." },
    ],
    process: ["Identify affected people and system stakeholders.", "Study context, needs, harms and existing workarounds.", "Define requirements grounded in evidence.", "Co-create multiple possible responses.", "Prototype and evaluate with representative people.", "Implement, measure and continue learning."],
    example: { title: "Designing for medication reality", body: "Field research showed adherence was affected by shift work, shared homes, cost and side effects. A simple reminder-only concept could not address the real system of barriers.", outcome: "The service combined flexible scheduling, support routes and clearer clinical escalation." },
    mistakes: ["Assuming empathy workshops replace contact with real people.", "Designing for an average user who does not exist.", "Ignoring organisational rules that shape the experience."],
    tools: ["Contextual inquiry", "Service blueprints", "Participatory workshops", "Journey maps"], resources: ["The Field Guide to Human-Centered Design · IDEO.org", "Design Justice · Sasha Costanza-Chock", "ISO 9241-210"], related: ["ux-foundations", "design-thinking"],
  },
  {
    slug: "jobs-to-be-done", title: "Jobs-to-be-Done", category: "Strategy", colors: ["#ef5438", "#283b7c", "#fbede4"], art: 7,
    overview: "Understand the progress people seek and the forces shaping their choices.",
    introduction: "Jobs-to-be-Done examines why people adopt, switch or abandon products in a situation. The unit of analysis is the progress someone is trying to make, including functional, social and emotional dimensions, not their demographic profile alone.",
    principles: [
      { title: "Progress in context", body: "A job emerges from a situation and desired change, not from a product category." },
      { title: "Study real choices", body: "Recent adoption and switching stories reveal forces more reliably than hypothetical preference questions." },
      { title: "Include competing solutions", body: "The true competition may be a workaround, a spreadsheet, another person or doing nothing." },
    ],
    frameworks: [
      { name: "Job statement", description: "When [situation], I want to [motivation], so I can [expected progress]." },
      { name: "Four forces", description: "Push of the current situation, pull of a new solution, anxiety of change and habit of the present." },
      { name: "Functional, emotional, social jobs", description: "Account for practical outcomes, personal feelings and how people want to be perceived." },
    ],
    process: ["Recruit people around a recent relevant choice.", "Reconstruct the timeline from first thought to decision.", "Identify pushes, pulls, anxieties and habits.", "Describe desired progress and competing solutions.", "Cluster stable job patterns.", "Shape and test a value proposition around the job."],
    example: { title: "The job behind sleep tracking", body: "People did not simply ‘want sleep data’. Some hired tracking to explain low energy, others to build a consistent routine or reassure themselves that change was working.", outcome: "Different jobs led to different guidance, feedback and entry-point priorities." },
    mistakes: ["Rebranding any task or need as a job.", "Writing job statements around product features.", "Segmenting only by demographics after uncovering different motivations."],
    tools: ["Switch interviews", "Timeline maps", "Forces diagram", "Job story cards"], resources: ["Competing Against Luck · Clayton Christensen et al.", "When Coffee and Kale Compete · Alan Klement", "Demand-Side Sales 101 · Bob Moesta"], templates: ["Switch interview guide", "Four forces canvas", "Job story sheet"], related: ["product-strategy", "user-research"],
  },
  {
    slug: "ai-for-ux-designers", title: "AI for UX Designers", category: "Technology", colors: ["#b98cff", "#ffed75", "#271444"], art: 8,
    overview: "Use AI to expand design capacity while protecting quality, privacy and human judgement.",
    introduction: "AI can accelerate synthesis, exploration, content and prototyping, but fluent output is not the same as reliable evidence. Designers add value by framing the right problem, grounding the model in context and evaluating consequences with human judgement.",
    principles: [
      { title: "Human accountability", body: "A person remains responsible for the decision, especially where outcomes affect health, money, access or safety." },
      { title: "Ground before generating", body: "Useful output depends on relevant context, constraints, examples and clear evaluation criteria." },
      { title: "Protect sensitive data", body: "Use approved tools and minimise personal, confidential or proprietary information." },
    ],
    bestPractices: ["Use AI for divergent drafts and pattern support, then verify against source evidence.", "Keep an audit trail of inputs, transformations and human decisions.", "Evaluate outputs for accuracy, bias, accessibility and downstream harm."],
    frameworks: [
      { name: "Human-in-the-loop", description: "Place human review and authority at consequential points in an AI-supported workflow." },
      { name: "Task decomposition", description: "Break work into bounded steps with clear inputs, outputs and evaluation criteria." },
      { name: "Risk-based use", description: "Increase evidence, review and control as uncertainty and consequence rise." },
    ],
    process: ["Define the task, risk and acceptable role for AI.", "Prepare safe, relevant context and examples.", "Generate multiple outputs or perspectives.", "Check claims against primary sources and raw evidence.", "Refine with design judgement and product constraints.", "Document, test with people and monitor the result."],
    example: { title: "Accelerating research synthesis safely", body: "A team used an approved model to cluster de-identified notes, then researchers checked every theme against recordings, restored contradictions and wrote confidence levels.", outcome: "AI reduced sorting effort without becoming the source of truth." },
    mistakes: ["Uploading sensitive participant data to an unapproved service.", "Presenting generated personas as research findings.", "Optimising prompt craft while skipping product evaluation."],
    tools: ["ChatGPT", "Codex", "Figma AI", "Enterprise-approved language models"], resources: ["NIST AI Risk Management Framework", "People + AI Guidebook · Google", "AI UX patterns · Partnership on AI"], videos: ["Nielsen Norman Group · AI and UX research", "Figma · AI product design workflows"], templates: ["AI task brief", "Output evaluation rubric", "AI risk check"], related: ["user-research", "product-strategy"],
  },
  {
    slug: "interactions", title: "Interactions", category: "UI", colors: ["#152d26", "#ff765d", "#f9efe5"], art: 2,
    overview: "A compact pattern library for states, gestures, feedback and product micro-interactions.",
    introduction: "Micro-interactions are contained moments built around a trigger, rules, feedback and loops or modes. Done well, they clarify cause and effect, reward progress and bring character to a product without competing with the task.",
    principles: [
      { title: "Feedback follows action", body: "Respond immediately, then keep longer processes visible and interruptible." },
      { title: "Motion explains change", body: "Use continuity, direction and timing to show where objects came from and what changed." },
      { title: "Delight stays optional", body: "Personality should never obscure status, slow repetition or block reduced-motion preferences." },
    ],
    frameworks: [
      { name: "Trigger, rules, feedback, loops", description: "Dan Saffer’s anatomy for defining how a micro-interaction begins, works, responds and repeats." },
      { name: "Motion choreography", description: "Coordinate hierarchy, timing and spatial relationships across entering and exiting elements." },
      { name: "Gesture affordance", description: "Pair gestures with visible cues and accessible alternatives so interaction does not depend on discovery alone." },
    ],
    process: ["Identify the trigger and user intent.", "Define rules, states and interruption behaviour.", "Choose feedback that explains the result.", "Tune duration, easing and spatial logic.", "Provide keyboard, assistive and reduced-motion equivalents.", "Test repeated use and edge cases."],
    example: { title: "Opening a collectible volume", body: "Selecting a book lifts it from the shelf, brings the cover forward and transitions into the topic page. Reduced-motion users move directly to the page without the transformation.", outcome: "The transition reinforces the library metaphor while preserving speed and accessibility." },
    mistakes: ["Animating every available property.", "Using gesture-only controls with no visible alternative.", "Making frequent actions wait for decorative motion."],
    tools: ["Framer Motion", "Motion One", "Figma Motion", "Chrome DevTools"], resources: ["Microinteractions · Dan Saffer", "Designing Interface Animation · Val Head", "Material Design motion guidance"], templates: ["Interaction state map", "Motion specification", "Reduced-motion checklist"], related: ["interaction-design", "prototyping"],
  },
];

export const books: Book[] = rawBooks.map((book, index) => ({
  ...defaults,
  ...book,
  number: String(index + 1).padStart(2, "0"),
})) as Book[];

export function getBookBySlug(slug: string) {
  return books.find((book) => book.slug === slug);
}
