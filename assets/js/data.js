/* ============================================================
   Study guide data
   All page numbers refer to Project_Documentation_format_merged_final_v2.docx
   (the 101-page rendered document; printed page numbers match the TOC).
   ============================================================ */

window.SG_DATA = (function () {
  "use strict";

  /* ---------- source references ---------- */
  const refs = {
    "doc-intro": {
      label: "Doc p. 1",
      kind: "Chapter",
      title: "Chapter I — Introduction",
      body: "Background, statement of the problem, objectives, scope and limitations. The chapter frames the comparison: AI tutors are proliferating, but their architectures are hard to compare.",
      source: "Project documentation, Chapter I, pp. 1–4.",
      page: "1–4"
    },
    "doc-ch2": {
      label: "Doc p. 5",
      kind: "Chapter",
      title: "Chapter II — Discussion of Related Research Studies",
      body: "The three studies are summarised one by one: background, methodology, system description, and results. This is where the raw evidence lives.",
      source: "Project documentation, Chapter II, pp. 5–47.",
      page: "5–47"
    },
    "doc-mealf-method": {
      label: "Doc p. 6",
      kind: "Section",
      title: "MEALF — Research Methodology",
      body: "Convergent parallel mixed methods, partially randomised quasi-experimental pretest–posttest control-group design, 16 weeks, 100 students, 15 teachers, three Algerian universities.",
      source: "Project documentation, Chapter II, pp. 6–11; Boumediene et al. (2026).",
      page: "6–11"
    },
    "doc-mealf-results": {
      label: "Doc p. 12",
      kind: "Section",
      title: "MEALF — Results and Findings",
      body: "Proficiency, engagement, metacognitive awareness, four learner profiles, teacher reactions, and implementation barriers.",
      source: "Project documentation, Chapter II, pp. 12–14; Boumediene et al. (2026).",
      page: "12–14"
    },
    "doc-ela-method": {
      label: "Doc p. 17",
      kind: "Section",
      title: "ELA Tutor — Research Methodology",
      body: "Applied research; design, develop, implement, evaluate. 150 undergraduates, three evaluation phases, Likert questionnaire, non-parametric tests, and a simulated RL case study.",
      source: "Project documentation, Chapter II, pp. 17–23; López-Goyez et al. (2026).",
      page: "17–23"
    },
    "doc-ela-results": {
      label: "Doc p. 26",
      kind: "Section",
      title: "ELA Tutor — Results and Findings",
      body: "Usability 3.77, satisfaction/usefulness 3.82, accessibility/interaction 3.90; qualitative themes; Q-score convergence in simulation.",
      source: "Project documentation, Chapter II, pp. 26–30; López-Goyez et al. (2026).",
      page: "26–30"
    },
    "doc-fuzzy-method": {
      label: "Doc p. 33",
      kind: "Section",
      title: "Fuzzy ITS — Research Methodology",
      body: "Quantitative experimental evaluation; 140 Informatics students in two groups of 70; six weeks; six criteria drawn from CIAO! and Lynch & Ghergulescu; t-tests.",
      source: "Project documentation, Chapter II, pp. 33–37; Chrysafiadi et al. (2023).",
      page: "33–37"
    },
    "doc-fuzzy-results": {
      label: "Doc p. 38",
      kind: "Section",
      title: "Fuzzy ITS — Results and Findings",
      body: "Test scores, interaction counts, accuracy ratings, usability and satisfaction, engagement, and dropout.",
      source: "Project documentation, Chapter II, pp. 38–47; Chrysafiadi et al. (2023).",
      page: "38–47"
    },
    "doc-mealf-arch": {
      label: "Doc p. 48",
      kind: "Section",
      title: "System Architecture of Research Study 1 — MEALF",
      body: "The five-layer pipeline explained layer by layer: collection, explainable processing, recommendation, explainability interfaces, and feedback.",
      source: "Project documentation, Chapter III, pp. 48–52; Boumediene et al. (2026).",
      page: "48–52"
    },
    "doc-ela-arch": {
      label: "Doc p. 53",
      kind: "Section",
      title: "System Architecture of Research Study 2 — ELA Tutor",
      body: "Five blocks under an ethics band: user interface, Moodle, middleware orchestration, reinforcement learning, and the data/knowledge layer.",
      source: "Project documentation, Chapter III, pp. 53–57; López-Goyez et al. (2026).",
      page: "53–57"
    },
    "doc-fuzzy-arch": {
      label: "Doc p. 58",
      kind: "Section",
      title: "System Architecture of Research Study 3 — Fuzzy ITS",
      body: "Six components and two views of the same flow: the high-level architecture and the fine-grained processing modules.",
      source: "Project documentation, Chapter III, pp. 58–62; Chrysafiadi et al. (2023).",
      page: "58–62"
    },
    "doc-compare": {
      label: "Doc p. 63",
      kind: "Chapter",
      title: "Chapter IV — Comparative Analysis",
      body: "Four comparison tables: overall structure, major components, communication and data flow, and technologies. Then strengths, limitations, and the overall discussion.",
      source: "Project documentation, Chapter IV, pp. 63–87.",
      page: "63–87"
    },
    "doc-summary": {
      label: "Doc p. 88",
      kind: "Chapter",
      title: "Chapter V — Summary, Conclusion, Recommendations",
      body: "What the comparison found, what it means, and what each system should do next. Includes features for a future system.",
      source: "Project documentation, Chapter V, pp. 88–97.",
      page: "88–97"
    },
    "doc-rec": {
      label: "Doc p. 92",
      kind: "Section",
      title: "Recommendations per system",
      body: "MEALF: modular, mobile, cultural calibration, component testing. ELA: real pre/post test, richer rewards, teacher interface. Fuzzy: more subjects, learning rules, richer inputs, explanations.",
      source: "Project documentation, Chapter V, pp. 92–97.",
      page: "92–97"
    },
    "doc-refs": {
      label: "Doc p. 98",
      kind: "Section",
      title: "References",
      body: "The three source papers, with DOIs.",
      source: "Project documentation, p. 98.",
      page: "98"
    },

    /* figures */
    "fig-2-1": {
      label: "Fig. 2.1",
      kind: "Figure",
      title: "Multimodal Explainable Adaptive Learning Framework",
      body: "The framework diagram: four data modalities feeding an explainable engine, recommendations, stakeholder interfaces, and a feedback loop.",
      source: "Doc p. 10. Adapted from Boumediene et al. (2026), Acta Psychologica, 270, 107964, p. 6, Fig. 1.",
      page: "Doc 10 · source p. 6",
      img: "assets/img/mealf-adapted.png",
      imgAlt: "Five-layer MEALF architecture diagram"
    },
    "fig-2-2": {
      label: "Fig. 2.2",
      kind: "Figure",
      title: "RL cycle of the Meta-Agent Orchestrator",
      body: "State → strategy selection → reward → Q-value update → better selection. The Meta-Agent chooses strategies; it does not write the tutoring text.",
      source: "Doc p. 21. Adapted from López-Goyez et al. (2026), Applied Sciences, 16(3), 1323, p. 6, Fig. 1.",
      page: "Doc 21 · source p. 6",
      img: "assets/img/ela-rl.png",
      imgAlt: "Reinforcement learning cycle diagram"
    },
    "fig-2-3": {
      label: "Fig. 2.3",
      kind: "Figure",
      title: "Architecture of the proposed multi-agent ITS with RL",
      body: "The full ELA Tutor board: UI, Moodle, middleware, agents, router, RL module, and data layer.",
      source: "Doc p. 23. Adapted from López-Goyez et al. (2026), Applied Sciences, 16(3), 1323, p. 8, Fig. 2.",
      page: "Doc 23 · source p. 8",
      img: "assets/img/ela-fig2.png",
      imgAlt: "ELA Tutor architecture figure"
    },
    "fig-2-4": {
      label: "Fig. 2.4",
      kind: "Figure",
      title: "Fuzzy sets partition",
      body: "How a numeric score is split across the four knowledge sets. Partial membership is the whole point: a learner can be partly 'Insufficiently Known' and partly 'Known'.",
      source: "Doc p. 39. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6461, Fig. 3.",
      page: "Doc 39 · source p. 6461",
      img: "assets/img/fuzzy-sets.png",
      imgAlt: "Fuzzy sets partition figure"
    },
    "fig-2-5": {
      label: "Fig. 2.5",
      kind: "Figure",
      title: "The evaluation research methodology",
      body: "Two groups, six weeks, questionnaires, a programming knowledge test, logs, and statistical comparison.",
      source: "Doc p. 39. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6460, Fig. 1.",
      page: "Doc 39 · source p. 6460",
      img: "assets/img/fuzzy-method.png",
      imgAlt: "Fuzzy ITS evaluation methodology figure"
    },
    "fig-3-1": {
      label: "Fig. 3.1",
      kind: "Figure",
      title: "MEALF — architecture",
      body: "The same system redrawn for the architecture chapter: five layers in a pipeline, with human-centred principles across all of them.",
      source: "Doc p. 51. Adapted from Boumediene et al. (2026), Acta Psychologica, 270, 107964, p. 6, Fig. 1.",
      page: "Doc 51 · source p. 6",
      img: "assets/img/mealf-adapted.png",
      imgAlt: "MEALF architecture figure"
    },
    "fig-3-2": {
      label: "Fig. 3.2",
      kind: "Figure",
      title: "ELA Tutor — architecture",
      body: "Five blocks under a continuous band of ethical and pedagogical principles. The router sits at the centre of the middleware.",
      source: "Doc p. 56. Adapted from López-Goyez et al. (2026), Applied Sciences, 16(3), 1323, p. 8, Fig. 2.",
      page: "Doc 56 · source p. 8",
      img: "assets/img/ela-fig2.png",
      imgAlt: "ELA Tutor architecture figure"
    },
    "fig-3-3": {
      label: "Fig. 3.3",
      kind: "Figure",
      title: "High-level architecture of the fuzzy-based ITS",
      body: "Six boxes and the arrows between them: interface, student model, fuzzy inference system, rules, knowledge domain, lesson sequence definer.",
      source: "Doc p. 62. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6461, Fig. 2.",
      page: "Doc 62 · source p. 6461",
      img: "assets/img/fuzzy-fig2.png",
      imgAlt: "Fuzzy ITS high-level architecture figure"
    },
    "fig-3-4": {
      label: "Fig. 3.4",
      kind: "Figure",
      title: "Components and data flow of the fuzzy ITS",
      body: "The fine-grained view: fuzzy sets definer, total knowledge level definer, three stores, and the lesson sequence definer.",
      source: "Doc p. 64. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6464, Fig. 6.",
      page: "Doc 64 · source p. 6464",
      img: "assets/img/fuzzy-fig6.png",
      imgAlt: "Fuzzy ITS detailed components and data flow figure"
    },

    /* tables */
    "tab-2-2": {
      label: "Table 2.2",
      kind: "Table",
      title: "Language proficiency outcomes and gain-score comparison",
      body: "The core MEALF result: overall proficiency gain 12.4 vs 7.1 points; t(98) = 5.55, p < .001, d = 1.11. Every sub-skill also favoured the experimental group.",
      source: "Doc p. 15. Adapted from Boumediene et al. (2026), Acta Psychologica, 270, 107964, p. 11, Table 2.",
      page: "Doc 15 · source p. 11"
    },
    "tab-2-5": {
      label: "Table 2.5",
      kind: "Table",
      title: "Descriptive statistics of ELA Tutor dimensions",
      body: "Usability M = 3.77 (SD 1.21); satisfaction & usefulness M = 3.82 (SD 1.02); accessibility & interaction M = 3.90 (SD 1.15). All above the 3.0 midpoint.",
      source: "Doc p. 29. Adapted from López-Goyez et al. (2026), Applied Sciences, 16(3), 1323, p. 21, Table 12.",
      page: "Doc 29 · source p. 21"
    },
    "tab-2-7": {
      label: "Table 2.7",
      kind: "Table",
      title: "Simulated interaction scenarios and RL decision outcomes",
      body: "Seven simulated scenarios showing the router's choice, the reward, and the Q-score after the update. The ambiguous case drops to 0.33 — evidence that the policy adjusted.",
      source: "Doc p. 33. Adapted from López-Goyez et al. (2026), Applied Sciences, 16(3), 1323, p. 25, Table 18.",
      page: "Doc 33 · source p. 25"
    },
    "tab-2-9": {
      label: "Table 2.9",
      kind: "Table",
      title: "t-test results on learners' programming performance",
      body: "Group A (fuzzy) mean 8.314 vs Group B mean 7.15; t = 4.327, df = 138, two-tailed p = 2.89 × 10⁻⁵.",
      source: "Doc p. 43. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6471, Table 10.",
      page: "Doc 43 · source p. 6471"
    },
    "tab-2-10": {
      label: "Table 2.10",
      kind: "Table",
      title: "Interactions until completing a knowledge-domain chapter",
      body: "Group A needed 3.13 interactions; Group B needed 4.57. Fewer steps to finish a chapter.",
      source: "Doc p. 44. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6472, Table 11.",
      page: "Doc 44 · source p. 6472"
    },
    "tab-2-11": {
      label: "Table 2.11",
      kind: "Table",
      title: "Interactions until reaching the target knowledge level",
      body: "Group A 66.17 vs Group B 75.90 interactions; two-tailed p = 0.0376.",
      source: "Doc p. 44. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6472, Table 12.",
      page: "Doc 44 · source p. 6472"
    },
    "tab-2-21": {
      label: "Table 2.21",
      kind: "Table",
      title: "Dropout comparison",
      body: "14.29% of Group A dropped out, versus 32.86% of Group B; p = 0.0094.",
      source: "Doc p. 49. Adapted from Chrysafiadi et al. (2023), Education and Information Technologies, 28(6), p. 6479, Table 21.",
      page: "Doc 49 · source p. 6479"
    },
    "tab-4-1": {
      label: "Table 4.1",
      kind: "Table",
      title: "Comparison of overall system structure",
      body: "Structure, information handling, inputs, adaptation mechanism, deployment, and the human/transparency/ethics role — side by side.",
      source: "Project documentation, Chapter IV, p. 67.",
      page: "Doc 67"
    },
    "tab-4-2": {
      label: "Table 4.2",
      kind: "Table",
      title: "Comparison of major components",
      body: "Hardware, software components, and AI methods for each system, including the software versions the papers report.",
      source: "Project documentation, Chapter IV, p. 70.",
      page: "Doc 70"
    },
    "tab-4-3": {
      label: "Table 4.3",
      kind: "Table",
      title: "Comparison of communication and data flow",
      body: "Flow type and the numbered stages of each system, from learner input to the output returned.",
      source: "Project documentation, Chapter IV, p. 74.",
      page: "Doc 74"
    },
    "tab-4-4": {
      label: "Table 4.4",
      kind: "Table",
      title: "Comparison of technologies and architectural approaches",
      body: "Design basis, platform and stack, and AI techniques — plus what each choice buys and costs.",
      source: "Project documentation, Chapter IV, p. 78.",
      page: "Doc 78"
    },

    /* papers */
    "boumediene": {
      label: "Boumediene 2026",
      kind: "Paper",
      title: "Evaluating multimodal explainable adaptive learning in university EFL education",
      body: "Boumediene, H., Aljohani, A., & Bouakkaz, M. (2026). Acta Psychologica, 270, 107964.",
      source: "https://doi.org/10.1016/j.actpsy.2026.107964",
      page: "18 pp."
    },
    "lopez": {
      label: "López-Goyez 2026",
      kind: "Paper",
      title: "An adaptive multi-agent architecture with reinforcement learning and generative AI for intelligent tutoring systems",
      body: "López-Goyez, J. P., González-Briones, A., & Demazeau, Y. (2026). Applied Sciences, 16(3), 1323.",
      source: "https://doi.org/10.3390/app16031323",
      page: "30 pp."
    },
    "chrysafiadi": {
      label: "Chrysafiadi 2023",
      kind: "Paper",
      title: "Evaluating the user's experience, adaptivity and learning outcomes of a fuzzy-based intelligent tutoring system",
      body: "Chrysafiadi, K., Virvou, M., Tsihrintzis, G. A., & Hatzilygeroudis, I. (2023). Education and Information Technologies, 28(6), 6453–6483.",
      source: "https://doi.org/10.1007/s10639-022-11444-3",
      page: "31 pp."
    }
  };

  /* ---------- glossary ---------- */
  const glossary = [
    ["Adaptive learning", "Instruction that changes its sequence, difficulty, or support based on what the learner does. It is a goal, not a technology: rule-based, fuzzy, and machine-learning systems can all be adaptive.", "doc-intro"],
    ["Intelligent Tutoring System (ITS)", "A computer system that models the learner, the subject, and teaching decisions well enough to give individualised instruction. The three studies are all ITS variants.", "doc-intro"],
    ["Learning Management System (LMS)", "The platform that hosts courses, files, quizzes, and grades — for example Moodle. In ELA Tutor, Moodle supplies context only; it does not make the adaptive decisions.", "doc-ela-arch"],
    ["Learner model", "The system's stored picture of one student: knowledge, progress, errors, engagement, sometimes emotion. Every architecture separates this model from the logic that chooses what to teach.", "doc-compare"],
    ["Student model", "The fuzzy ITS's name for its learner model. It stores progress and the estimated knowledge level for each programming concept.", "doc-fuzzy-arch"],
    ["Domain model", "The structure of what is being taught: concepts, lessons, and the dependencies between them. In the fuzzy ITS it is 31 programming chapters plus a dependency network.", "doc-fuzzy-arch"],
    ["Pedagogical model", "The part that decides what to do next: explain, practise, review, skip, or change tone. The 'teaching brain' of the architecture.", "doc-compare"],
    ["Scaffolding", "Temporary support that helps a learner complete a task they could not yet do alone, removed as competence grows.", "doc-mealf-arch"],
    ["Metacognition", "Awareness and regulation of one's own learning — knowing what you know, what you don't, and which strategy to use. MEALF measured reading-strategy awareness.", "doc-mealf-results"],
    ["Multimodal learning analytics", "Using several data streams at once (text, speech, gaze, behaviour) to build a richer learner model than a single test score can.", "doc-mealf-arch"],
    ["Natural language processing (NLP)", "Software that analyses text: syntax, vocabulary, coherence, error patterns. MEALF used it on essays, forum posts, and revisions.", "fig-2-1"],
    ["Automatic speech recognition (ASR)", "Turning spoken audio into text, plus acoustic features such as rate, pauses, and pronunciation.", "fig-2-1"],
    ["Eye tracking", "Recording where and how the eyes move. Fixations are pauses; saccades are jumps; regressions are backward jumps, often a sign of rereading.", "doc-mealf-arch"],
    ["Random Forest", "An ensemble of decision trees that votes on a prediction. Strong accuracy and usable feature-importance, which is why MEALF chose it for proficiency estimates.", "doc-mealf-arch"],
    ["Decision Tree", "A flowchart-like model of if–then rules. MEALF used it because its rules can be shown to a teacher as an explanation.", "doc-mealf-arch"],
    ["LIME", "Local Interpretable Model-Agnostic Explanations. It explains one prediction by perturbing the input and watching how the output changes.", "doc-mealf-arch"],
    ["SHAP", "Shapley Additive exPlanations. It assigns each feature a contribution to a prediction, with a game-theory guarantee of fair allocation.", "doc-mealf-arch"],
    ["Feature importance", "A ranking of which input variables most influenced a model's output. It is the raw material of an explanation.", "doc-mealf-arch"],
    ["K-means clustering", "An unsupervised method that groups similar cases. MEALF used it only for exploratory learner profiles, not for the main predictions.", "doc-mealf-results"],
    ["Fuzzy logic", "Reasoning with degrees of truth rather than yes/no. A score can be 0.6 'Known' and 0.4 'Insufficiently Known' at the same time.", "doc-fuzzy-arch"],
    ["Fuzzy set", "A set whose members have a grade of membership between 0 and 1. The fuzzy ITS uses four: Unknown, Insufficiently Known, Known, Learned.", "doc-fuzzy-arch"],
    ["Membership function", "The curve that converts a crisp value (a test score) into membership degrees. The paper's shapes are trapezoidal.", "doc-fuzzy-arch"],
    ["Fuzzy inference system", "The reasoning engine that applies fuzzy rules to membership values and produces a conclusion — here, an updated knowledge estimate.", "doc-fuzzy-arch"],
    ["Rule base", "The stored if–then rules. In the fuzzy ITS the rules are written by experts in advance, which makes them transparent but fixed.", "doc-fuzzy-arch"],
    ["Reinforcement learning (RL)", "Learning by trial, reward, and repetition. The system tries an action, receives a reward, and adjusts the value of that action in that state.", "doc-ela-arch"],
    ["Q-learning", "A simple RL method that stores a value Q(state, action) and updates it toward the reward received. ELA Tutor uses a tabular, incremental-average version.", "doc-ela-arch"],
    ["State, action, reward, policy", "The four RL primitives: where the learner is (state), what the tutor can do (action), how good the result was (reward), and the learned rule for choosing actions (policy).", "doc-ela-arch"],
    ["Exploration vs exploitation", "Trying a new action to learn versus using the best-known action. ELA Tutor avoids random exploration with students by gating on confidence.", "doc-ela-arch"],
    ["Confidence gating", "Using the learned policy only when there is enough evidence; otherwise falling back to safe heuristics or constrained LLM inference.", "doc-ela-arch"],
    ["Multi-agent system (MAS)", "A system built from several specialised software agents that cooperate. ELA Tutor splits tutoring into pedagogical, technical, analysis, empathetic, and ethical agents.", "doc-ela-arch"],
    ["Orchestration", "The coordination layer that routes work between services. ELA Tutor uses n8n to sequence the API, agents, RL module, database, and LLM.", "doc-ela-arch"],
    ["Microservices", "An architecture of small independent services, each deployable on its own. It allows one component to be replaced without stopping the system.", "doc-ela-arch"],
    ["Container (Docker)", "A packaged runtime that includes an application and its dependencies. Containers make the ELA Tutor components portable and independently updatable.", "doc-ela-arch"],
    ["Webhook", "An HTTP callback: one service posts data to another when something happens. ELA Tutor uses webhooks to move a student message through the pipeline.", "doc-ela-arch"],
    ["REST API", "A standard interface for services to exchange data over HTTP. The Django/Node middleware exposes REST endpoints to the interface.", "doc-ela-arch"],
    ["Large language model (LLM)", "A model trained on text that can generate and interpret language. ELA Tutor uses GPT-4.1 for language, not for choosing the pedagogical strategy.", "doc-ela-arch"],
    ["Prompt", "The instruction and context sent to a language model. In ELA Tutor each agent builds its own prompt before calling the LLM.", "doc-ela-arch"],
    ["Human-in-the-loop", "A design in which a person can review, adjust, or override the system's decision. MEALF makes this structural; ELA Tutor's teacher role is indirect.", "doc-compare"],
    ["Explainable AI (XAI)", "Methods that make a model's output understandable to a person: feature attributions, rule extraction, confidence, and plain-language rationales.", "doc-mealf-arch"],
    ["Quasi-experimental design", "A study that compares groups but does not randomly assign every factor — for example, students are randomised but teachers and classes are not.", "doc-mealf-method"],
    ["Pretest–posttest control group", "Measure both groups before and after an intervention. The gain score is the post-test minus the pre-test.", "doc-mealf-method"],
    ["Mixed methods", "Combining numbers (tests, questionnaires) with words (interviews, observations) to answer different parts of the same question.", "doc-mealf-method"],
    ["Convergent parallel design", "Collecting quantitative and qualitative data at roughly the same time, then interpreting them together.", "doc-mealf-method"],
    ["Likert scale", "An ordered response scale, usually 1–5 from 'not at all' to 'very much'. Treating it as interval data is common but debatable.", "doc-ela-method"],
    ["t-test", "A statistical test for whether two group means differ more than chance would explain.", "doc-fuzzy-results"],
    ["p-value", "The probability of seeing a result at least this extreme if there were no real effect. Below .05 is conventionally called statistically significant.", "doc-fuzzy-results"],
    ["Effect size (Cohen's d)", "How large a difference is in standard-deviation units. d = 1.11 is a large effect; p alone only says it is unlikely to be zero.", "doc-mealf-results"],
    ["Mann–Whitney U", "A non-parametric test comparing two groups when the data are ordinal or not normally distributed.", "doc-ela-method"],
    ["Kruskal–Wallis", "A non-parametric test comparing three or more groups. ELA Tutor used it for age and prior-AI-knowledge comparisons.", "doc-ela-method"],
    ["Dropout rate", "The share of learners who stop using the system. The fuzzy ITS used it as a proxy for engagement and motivation.", "doc-fuzzy-results"],
    ["CEFR", "The Common European Framework of Reference for languages. MEALF recruited learners at B1–B2 intermediate level.", "doc-mealf-method"],
    ["EFL", "English as a Foreign Language — English learned in a setting where it is not the main language of daily life.", "doc-mealf-method"],
    ["IEEE Ethically Aligned Design", "A framework of ethical principles for autonomous and intelligent systems. ELA Tutor maps its architecture onto it.", "doc-ela-arch"],
    ["Formative feedback", "Feedback given during learning to guide improvement, rather than a final grade.", "doc-ela-arch"]
  ];

  /* ---------- diagram details ---------- */
  const diagrams = {
    mealf: {
      title: "MEALF · five-layer pipeline",
      nodes: {
        collect: {
          kicker: "Layer 1",
          title: "Multimodal data collection",
          body: "Four evidence streams are captured while the learner works: written text, speech, eye movements, and behaviour logs. Each stream is collected under privacy rules, with consent and an opt-out.",
          receives: "Essays, forum posts, chats, revisions; spoken tasks; reading/listening gaze; LMS clicks and time-on-task.",
          does: "Captures raw evidence from four modalities and keeps the streams separate for processing.",
          hands: "Raw text, audio, gaze series, and event logs.",
          tech: "NLP, ASR, eye tracker, LMS logging",
          ref: "doc-mealf-arch"
        },
        xai: {
          kicker: "Layer 2",
          title: "Explainable AI processing engine",
          body: "Each modality gets its own pipeline. The indicators are normalised and fused into one learner representation. Random Forests predict proficiency and gaps; Decision Trees produce rule-like advice; LIME and SHAP expose which features drove the output.",
          receives: "Raw multimodal evidence.",
          does: "Extracts indicators, fuses them, predicts, and attributes the prediction to features.",
          hands: "Proficiency estimates, skill-gap flags, and feature-level explanations with lineage intact.",
          tech: "Random Forest, Decision Tree, LIME, SHAP",
          ref: "doc-mealf-arch"
        },
        rec: {
          kicker: "Layer 3",
          title: "Adaptive recommendation system",
          body: "Predictions become three kinds of recommendation: learner-facing activities and resources, teacher-facing classroom advice, and peer-pairing suggestions based on complementary profiles. Each recommendation carries a rationale.",
          receives: "Predictions, skill gaps, and feature attributions.",
          does: "Chooses practice, resources, classroom moves, and peer matches; writes the reason for each.",
          hands: "Recommendations with explanations for three audiences.",
          tech: "Recommendation logic over the learner model",
          ref: "doc-mealf-arch"
        },
        ui: {
          kicker: "Layer 4",
          title: "Explainability interface layer",
          body: "Different views for different users. Learners see progress, goals, and plain-language reasons. Teachers see evidence, indicator weights, confidence, and an accept / modify / reject control. Administrators see aggregate, de-identified usage and equity measures.",
          receives: "Recommendations plus their evidence.",
          does: "Translates the same decision into the right level of detail for each stakeholder.",
          hands: "A decision by the teacher — accepted, changed, or rejected — and learner responses.",
          tech: "Role-specific dashboards",
          ref: "doc-mealf-arch"
        },
        feedback: {
          kicker: "Layer 5",
          title: "Feedback, adaptation and improvement",
          body: "Teacher overrides and learner responses are not discarded. They are treated as evidence about whether the recommendation was appropriate, and they update the models and pedagogical rules over time.",
          receives: "Accept / modify / reject events, learner behaviour, and feedback.",
          does: "Updates the models and rules; watches for cultural and situational mismatch.",
          hands: "A better next recommendation — and a trace of why the system changed.",
          tech: "Human feedback loop",
          ref: "doc-mealf-arch"
        }
      },
      trace: [
        { node: "collect", text: "Amina writes an essay in the MEALF interface, records a short spoken answer, reads a passage while the eye tracker runs, and works through activities. Four streams begin." },
        { node: "xai", text: "The text pipeline flags weak subordinate clauses; the speech pipeline notes pauses; gaze shows regressions on the same sentence; behaviour shows she avoided the grammar resource." },
        { node: "rec", text: "The Random Forest places her at B1/B2 with a grammar gap. A Decision Tree proposes subordinate-clause practice. LIME and SHAP say which evidence drove that call." },
        { node: "ui", text: "Amina sees 'practice subordinate clauses — 3 short tasks' with a plain reason. Her teacher sees the evidence, the indicator weights, and the confidence — then accepts or changes it." },
        { node: "feedback", text: "The teacher edits the sequence; Amina completes two tasks. Both signals update the models. The next recommendation starts from a slightly better picture." }
      ]
    },
    ela: {
      title: "ELA Tutor · request-and-response board",
      nodes: {
        ui: {
          kicker: "Block 1",
          title: "User interface",
          body: "A web chat where students and teachers talk to the tutor in natural language. It connects to the rest of the system through a communication layer and a webhook.",
          receives: "A typed message and the user's session.",
          does: "Sends the message into the middleware and displays the returned answer.",
          hands: "A normalised request to the API.",
          tech: "Web chat UI",
          ref: "doc-ela-arch"
        },
        moodle: {
          kicker: "Context",
          title: "Moodle LMS",
          body: "Moodle is the source of academic context — courses, activities, progress — but it holds no adaptive logic. The tutor reads from it and keeps it in sync.",
          receives: "Course and student data from the institution.",
          does: "Supplies real academic context to the middleware.",
          hands: "Course, activity, and progress records.",
          tech: "Moodle 4.5.5+",
          ref: "doc-ela-arch"
        },
        api: {
          kicker: "Middleware",
          title: "Django / Node.js API",
          body: "The service layer: authentication, session management, and synchronisation of academic information between Moodle, the interface, and the database.",
          receives: "Requests from the UI and data from Moodle.",
          does: "Authenticates, manages sessions, exposes REST endpoints, and syncs state.",
          hands: "A clean request to the orchestrator.",
          tech: "Django 5.2.9, Node.js 22.12.0",
          ref: "doc-ela-arch"
        },
        router: {
          kicker: "Decision",
          title: "Intelligent Switching Router",
          body: "The decision node. It classifies the request by type, topic, urgency, and complexity, reads the learner state, and chooses which agent or group of agents should respond. It can use the learned RL policy, a heuristic, or constrained LLM inference.",
          receives: "The request, learner profile, interaction history, and the RL policy.",
          does: "Selects the strategy and the agents; applies confidence gating.",
          hands: "An assignment to specific agents.",
          tech: "Routing logic + RL policy + heuristics",
          ref: "doc-ela-arch"
        },
        agents: {
          kicker: "Multi-agent system",
          title: "Specialised agents",
          body: "Each agent has one job: pedagogical explanation, technical practice, analysis and feedback, empathetic tone, ethical checking, translation, request classification, or Moodle data interpretation. The synthesis agent combines their outputs before delivery.",
          receives: "The routed request and its context.",
          does: "Produces a piece of the answer; the ethical agent checks it; synthesis combines it.",
          hands: "A composed, checked response.",
          tech: "GPT-4.1 behind each agent",
          ref: "doc-ela-arch"
        },
        rl: {
          kicker: "Learning",
          title: "Meta-Agent + RL",
          body: "The Meta-Agent does not talk to students and does not write explanations. It watches which strategy was used and what reward followed, then updates the policy. Rewards are +1, 0, or −1. The policy is stored in PostgreSQL.",
          receives: "State (knowledge × sentiment), chosen strategy, reward.",
          does: "Updates Q-values by incremental averaging; learns which strategy fits which state.",
          hands: "A policy the router can consult — when confidence is high enough.",
          tech: "Tabular Q-learning, reward calculator, policy store",
          ref: "doc-ela-arch"
        },
        data: {
          kicker: "Knowledge layer",
          title: "PostgreSQL + knowledge base",
          body: "Profiles, interaction history, metrics, the learned policy, a knowledge base, memory, external resources, and a document store. This is what makes the interaction traceable.",
          receives: "Writes from every service.",
          does: "Persists state and history; supports retrieval and audit.",
          hands: "Context for the next request.",
          tech: "PostgreSQL 8.14, knowledge base, memory",
          ref: "doc-ela-arch"
        }
      },
      trace: [
        { node: "ui", text: "A student types: 'I don't understand recursion.' The message leaves the chat UI through a webhook." },
        { node: "api", text: "The Django/Node API authenticates the session and forwards the request to the n8n orchestrator." },
        { node: "moodle", text: "The orchestrator pulls the student's course, current activities, and progress from Moodle — the academic context the LLM cannot guess." },
        { node: "router", text: "The translator normalises the message; the prompt agent classifies it as conceptual, medium urgency. State = estimated knowledge × sentiment." },
        { node: "rl", text: "The router checks the policy. If the Q-value is confident, the RL choice wins; otherwise it falls back to a safe heuristic or constrained LLM inference." },
        { node: "agents", text: "The pedagogical agent explains; the technical agent offers a code example; the empathetic agent adjusts tone; the ethical agent checks the draft; synthesis combines them." },
        { node: "data", text: "The answer returns. The student replies 'thanks, that helped' → reward +1 → the Q-value for that state and strategy is updated and logged." }
      ]
    },
    fuzzy: {
      title: "Fuzzy ITS · six components",
      nodes: {
        ui: {
          kicker: "Component 1",
          title: "User interface",
          body: "Where the learner reads material, takes tests, sees knowledge icons, and receives the list of concepts to revise.",
          receives: "Lessons, tests, and feedback from the system.",
          does: "Presents content and collects answers.",
          hands: "Test results and progress data.",
          tech: "Web interface",
          ref: "doc-fuzzy-arch"
        },
        student: {
          kicker: "Component 2",
          title: "Student model",
          body: "Stores the learner's history and the estimated knowledge level for each concept, expressed as four membership values rather than a single grade.",
          receives: "Test evidence and progress.",
          does: "Maintains the per-concept knowledge state.",
          hands: "The learner profile to the inference engine.",
          tech: "Profile store",
          ref: "doc-fuzzy-arch"
        },
        fis: {
          kicker: "Component 3",
          title: "Fuzzy inference system",
          body: "The reasoning engine. It combines the test result, the student model, the concept dependencies, and the rules to estimate total knowledge.",
          receives: "Membership values, profile, dependencies, rules.",
          does: "Applies fuzzy rules and updates related concepts.",
          hands: "An updated knowledge estimate.",
          tech: "Fuzzy rule-based inference",
          ref: "doc-fuzzy-arch"
        },
        rules: {
          kicker: "Component 4",
          title: "Rules",
          body: "The expert-written if–then rule base. It is transparent and predictable, but fixed in advance: the system does not learn new rules from interaction.",
          receives: "Design-time expert knowledge.",
          does: "Defines how evidence maps to conclusions.",
          hands: "Rule conditions to the inference engine.",
          tech: "Fuzzy rule base",
          ref: "doc-fuzzy-arch"
        },
        domain: {
          kicker: "Component 5",
          title: "Knowledge domain",
          body: "The 31 programming chapters plus the dependency network between concepts. Dependencies are why one test can update the estimate for related topics.",
          receives: "Curriculum design.",
          does: "Supplies learning material and concept relationships.",
          hands: "Content and dependencies to the inference and sequencing components.",
          tech: "31 chapters + dependency graph",
          ref: "doc-fuzzy-arch"
        },
        sequencer: {
          kicker: "Component 6",
          title: "Lessons' sequence definer",
          body: "Chooses what to teach next: a new concept, a prerequisite revision, or a skip over material already mastered. It is the pedagogical decision layer.",
          receives: "The updated knowledge estimate and domain structure.",
          does: "Selects the next lesson or revision.",
          hands: "The next activity to the interface.",
          tech: "Rule-based sequencing",
          ref: "doc-fuzzy-arch"
        }
      },
      trace: [
        { node: "ui", text: "A new learner logs in. The system treats every concept as unknown and starts with variables, constants, and operators." },
        { node: "student", text: "After practice, the learner takes a test and scores 73/100. That number enters the student model." },
        { node: "fis", text: "The fuzzy sets definer converts 73 into membership values — about 0.4 Insufficiently Known and 0.6 Known. The inference engine combines this with dependencies and rules." },
        { node: "domain", text: "Because concepts are linked, the update propagates to related topics: a weak prerequisite lowers the estimate for the concepts that depend on it." },
        { node: "sequencer", text: "The sequence definer reads the new estimate and chooses: review the prerequisite, continue to the next concept, or skip what is already mastered." },
        { node: "ui", text: "The interface shows the knowledge level with icons and text, plus a revision list. The next test starts the loop again." }
      ]
    }
  };

  /* ---------- quiz ---------- */
  const quiz = [
    {
      q: "What does MEALF stand for?",
      opts: ["Multimodal Explainable Adaptive Learning Framework", "Multi-Agent Empathetic Adaptive Learning Framework", "Model-Explainable Automated Learning Framework", "Multimodal Evaluation of Adaptive Learner Feedback"],
      a: 0,
      why: "The name names its three commitments: multimodal evidence, explainability, and adaptation.",
      ref: "doc-mealf-arch"
    },
    {
      q: "Which four data modalities does MEALF collect?",
      opts: ["Text, speech, eye movement, behaviour", "Text, video, keystrokes, grades", "Speech, mouse movement, grades, attendance", "Eye movement, facial expression, text, audio"],
      a: 0,
      why: "Text (writing, forums, revisions), speech (spoken tasks), visual (eye tracking during reading/listening), and behavioural (time-on-task, help-seeking, collaboration, resource use).",
      ref: "doc-mealf-arch"
    },
    {
      q: "Why did MEALF choose Random Forests and Decision Trees instead of the most accurate model available?",
      opts: ["They were the only models that could run on a laptop", "They offer interpretable outputs that can be shown to teachers", "They require no training data", "They are the standard models in language testing"],
      a: 1,
      why: "The authors selected models for pedagogical interpretability and actionability, not for a marginal accuracy gain. A Decision Tree's rules can be explained; a Random Forest's feature importances can be inspected.",
      ref: "doc-mealf-arch"
    },
    {
      q: "What is the teacher's role in MEALF?",
      opts: ["To train the Random Forest", "To accept, modify, or reject every recommendation", "To write the LIME explanations", "To approve each student's login"],
      a: 1,
      why: "The teacher dashboard shows evidence and confidence, and the teacher keeps decision authority. MEALF is decision support, not an autonomous decision-maker.",
      ref: "doc-mealf-arch"
    },
    {
      q: "MEALF's overall proficiency gain was 12.4 points. What was the control group's gain?",
      opts: ["7.1 points", "9.8 points", "12.4 points", "2.2 points"],
      a: 0,
      why: "Experimental gain 12.4 (SD 4.3) vs control gain 7.1 (SD 5.2); t(98) = 5.55, p < .001, d = 1.11.",
      ref: "tab-2-2"
    },
    {
      q: "What is the main methodological limitation of the MEALF evaluation?",
      opts: ["No students participated", "The intervention bundled many features, so the gain cannot be attributed to one of them", "The study lasted only one day", "The control group used no English instruction at all"],
      a: 1,
      why: "Multimodal analytics, recommendations, explanations, teacher control, and training were introduced together. The study shows the package worked, not which ingredient did the work.",
      ref: "doc-mealf-results"
    },
    {
      q: "Which learner profiles emerged from MEALF's exploratory clustering?",
      opts: ["Fast, medium, slow, and disengaged", "Strategic Multimodal, Text-Oriented, Orally-Oriented, Developing Multimodal", "Visual, auditory, kinesthetic, reading", "Beginner, intermediate, advanced, expert"],
      a: 1,
      why: "The four profiles showed complementary strengths — for example, better writing than speaking — which a single proficiency score would hide.",
      ref: "doc-mealf-results"
    },
    {
      q: "What does LIME do in MEALF?",
      opts: ["It translates the interface into Arabic", "It explains an individual prediction by showing which features mattered locally", "It schedules the 16-week intervention", "It measures eye fixations"],
      a: 1,
      why: "LIME is Local Interpretable Model-Agnostic Explanations: it explains one prediction, not the whole model. SHAP gives feature contributions with a game-theory grounding.",
      ref: "doc-mealf-arch"
    },

    {
      q: "ELA Tutor is integrated into which learning platform?",
      opts: ["Canvas", "Moodle", "Blackboard", "Google Classroom"],
      a: 1,
      why: "Moodle supplies the academic context — courses, activities, progress — while the adaptive logic lives in the middleware.",
      ref: "doc-ela-arch"
    },
    {
      q: "What is the job of the Intelligent Switching Router?",
      opts: ["To generate every answer with GPT-4.1", "To classify the request and select which agents should respond", "To store the PostgreSQL database", "To replace Moodle"],
      a: 1,
      why: "The router is the decision node: it reads request type, learner state, and history, then chooses the strategy and the agents. It does not write the tutoring text itself.",
      ref: "doc-ela-arch"
    },
    {
      q: "What are the three reward values in ELA Tutor's RL loop?",
      opts: ["1, 2, 3", "+1, 0, −1", "0.0, 0.5, 1.0", "A, B, C"],
      a: 1,
      why: "+1 for positive feedback, 0 for neutral or inconclusive, −1 for negative. The Q-value is updated by incremental averaging.",
      ref: "doc-ela-arch"
    },
    {
      q: "What is 'confidence gating' in ELA Tutor?",
      opts: ["The LLM refuses to answer personal questions", "The learned policy is used only when there is enough evidence; otherwise the system falls back to heuristics", "Students must pass a test before using the tutor", "The router hides low-confidence answers from teachers"],
      a: 1,
      why: "Real students should not be exposed to random exploration. The system uses the RL policy when confident and safe deterministic behaviour otherwise.",
      ref: "doc-ela-arch"
    },
    {
      q: "What does the Meta-Agent actually do?",
      opts: ["It writes the pedagogical explanations", "It chooses strategies and agents, and learns from rewards", "It hosts the Moodle database", "It translates Spanish into English"],
      a: 1,
      why: "The Meta-Agent manages strategy selection. It does not generate content and does not talk to students directly — a deliberate separation for traceability.",
      ref: "doc-ela-arch"
    },
    {
      q: "How many students evaluated ELA Tutor, and in what programme?",
      opts: ["100 EFL students in Algeria", "150 Multimedia and Audiovisual Production undergraduates", "140 Informatics students in Greece", "70 teachers across three universities"],
      a: 1,
      why: "150 undergraduates participated voluntarily in the real user-centred evaluation, in three phases.",
      ref: "doc-ela-method"
    },
    {
      q: "Which dimension received the highest mean rating in the ELA Tutor questionnaire?",
      opts: ["Usability (3.77)", "Satisfaction and usefulness (3.82)", "Accessibility and interaction (3.90)", "Learning gains (4.10)"],
      a: 2,
      why: "Accessibility and interaction scored 3.90, followed by satisfaction/usefulness 3.82 and usability 3.77. No learning outcome was measured.",
      ref: "tab-2-5"
    },
    {
      q: "What is the strongest criticism of the ELA Tutor evaluation?",
      opts: ["The system was never used by real students", "The RL component was tested only in simulation, and learning outcomes were not measured", "The interface was not built", "Moodle integration failed"],
      a: 1,
      why: "The real study measured perceptions with a questionnaire. The RL mechanism was validated in a small simulated state/action space. Perceived effectiveness is not the same as learning.",
      ref: "doc-ela-results"
    },
    {
      q: "Why does the ELA architecture separate the LLM from the router and RL meta-agent?",
      opts: ["To reduce the number of Docker containers", "So language generation does not decide the pedagogical strategy, which improves traceability", "Because GPT-4.1 cannot answer pedagogical questions", "To avoid using Moodle"],
      a: 1,
      why: "The LLM produces text; the router and meta-agent decide what kind of help to give. That separation is the paper's main transparency argument.",
      ref: "doc-ela-arch"
    },

    {
      q: "Which four fuzzy sets represent a learner's knowledge in the fuzzy ITS?",
      opts: ["Novice, Intermediate, Advanced, Expert", "Unknown, Insufficiently Known, Known, Learned", "Low, Medium, High, Mastered", "Not Started, In Progress, Complete, Reviewed"],
      a: 1,
      why: "Those four labels are the fuzzy values. A score can belong partly to two adjacent sets, which is how partial knowledge is represented.",
      ref: "doc-fuzzy-arch"
    },
    {
      q: "What is the fuzzy ITS's only input signal?",
      opts: ["The learner's test score", "Eye movements and speech", "The teacher's rating", "Time spent online"],
      a: 0,
      why: "Almost solely the concept test score, converted into four membership degrees. That is both its simplicity and its limitation.",
      ref: "tab-4-1"
    },
    {
      q: "In the fuzzy ITS, why does one test update the estimates for other concepts too?",
      opts: ["Because all concepts have the same weight", "Because the knowledge domain stores dependencies between concepts, and the rules propagate the update", "Because the student model is shared across learners", "Because the test is always 100 questions"],
      a: 1,
      why: "The dependency network plus the fuzzy rules let evidence about one concept revise related concepts — for example, a weak prerequisite lowers dependent topics.",
      ref: "doc-fuzzy-arch"
    },
    {
      q: "What was the fuzzy group's mean programming test score, versus the control?",
      opts: ["8.31 vs 7.15", "7.15 vs 8.31", "66.17 vs 75.90", "4.37 vs 4.27"],
      a: 0,
      why: "Group A (fuzzy) 8.314, Group B 7.15; t = 4.327, df = 138, p = 2.89 × 10⁻⁵.",
      ref: "tab-2-9"
    },
    {
      q: "How many interactions did the fuzzy group need to complete a chapter, versus the control?",
      opts: ["3.13 vs 4.57", "4.57 vs 3.13", "66.17 vs 75.90", "14.29 vs 32.86"],
      a: 0,
      why: "3.13 vs 4.57 interactions per chapter. To reach the target knowledge level the figures were 66.17 vs 75.90.",
      ref: "tab-2-10"
    },
    {
      q: "What happened to dropout in the fuzzy ITS study?",
      opts: ["It rose from 14.29% to 32.86%", "It fell from 32.86% to 14.29%", "It was identical in both groups", "It was not measured"],
      a: 1,
      why: "Group A 14.29%, Group B 32.86%, p = 0.0094. The fuzzy group stayed engaged longer.",
      ref: "tab-2-21"
    },
    {
      q: "Which is the main limitation of the fuzzy ITS architecture?",
      opts: ["It requires eye-tracking hardware", "Its rules and membership functions are fixed by experts, so it does not learn from interaction", "It cannot run in a browser", "It uses too many external AI services"],
      a: 1,
      why: "The rules are transparent but static. The system also takes one input, covers one domain, and has no teacher or explanation interface.",
      ref: "doc-fuzzy-arch"
    },

    {
      q: "Which five elements form the common skeleton of all three architectures?",
      opts: ["Camera, microphone, keyboard, screen, database", "Learner model, data store, decision component, interface, feedback loop", "Login, quiz, grade, certificate, email", "LLM, RL, fuzzy logic, Docker, Moodle"],
      a: 1,
      why: "The comparison chapter shows the same five-part skeleton in all three; what differs is where the intelligence sits and how visible the loop is.",
      ref: "doc-compare"
    },
    {
      q: "Where does the 'intelligence' live in each system, respectively?",
      opts: ["Fuzzy rules; explainable ML; LLM agents + RL router", "Explainable ML; LLM agents + RL router; fuzzy inference", "LLM agents; fuzzy rules; explainable ML", "RL router; fuzzy inference; explainable ML"],
      a: 1,
      why: "MEALF: explainable machine learning. ELA Tutor: LLM-based agents coordinated by a router and RL meta-agent. Fuzzy ITS: a fuzzy inference system.",
      ref: "doc-compare"
    },
    {
      q: "Which system is the most deployable inside an existing university LMS?",
      opts: ["MEALF", "ELA Tutor", "Fuzzy ITS", "All three equally"],
      a: 1,
      why: "ELA Tutor runs in Docker, treats Moodle as a context provider, and is designed as replaceable microservices. MEALF needs its own LMS plus sensors; the fuzzy ITS is a standalone web environment.",
      ref: "doc-compare"
    },
    {
      q: "Why can't the three systems be ranked on a single 'best architecture' scale?",
      opts: ["Because they were built by the same authors", "Because they differ in domain, sample, duration, design, and the type of evidence they produce", "Because none of them was evaluated", "Because all three use different programming languages"],
      a: 1,
      why: "MEALF's strongest evidence is learning gain; ELA's is acceptance and technical feasibility; the fuzzy ITS's is efficiency and accuracy. Different evidence types are not directly comparable.",
      ref: "doc-compare"
    },
    {
      q: "Which combination does the document recommend for a future system?",
      opts: ["ELA's deployment and modularity + MEALF's explanations and teacher control + fuzzy ITS's transparent knowledge modelling", "MEALF's eye tracking + ELA's Moodle + fuzzy ITS's dropout measure", "Only the fuzzy ITS, because it is cheapest", "Only MEALF, because it has the largest effect size"],
      a: 0,
      why: "The synthesis recommends combining the strengths: deployable modularity, explainability with human control, and transparent knowledge modelling — plus longer controlled studies.",
      ref: "doc-summary"
    }
  ];

  /* ---------- flashcards ---------- */
  const flashcards = [
    ["Learner model", "The system's stored picture of a student: knowledge, progress, errors, engagement. Every architecture separates it from the teaching logic.", "doc-compare"],
    ["Domain model", "The subject structure: concepts, lessons, and dependencies. The fuzzy ITS uses 31 programming chapters plus a dependency network.", "doc-fuzzy-arch"],
    ["Pedagogical model", "The decision layer that chooses what to do next: explain, practise, review, skip, or change tone.", "doc-compare"],
    ["ITS", "Intelligent Tutoring System — software that models the learner, the domain, and teaching decisions to individualise instruction.", "doc-intro"],
    ["LMS", "Learning Management System — hosts courses, files, quizzes, grades. Moodle is the one ELA Tutor plugs into.", "doc-ela-arch"],
    ["Multimodal analytics", "Combining several data streams (text, speech, gaze, behaviour) into one learner picture.", "doc-mealf-arch"],
    ["Random Forest", "Many decision trees voting together. Strong prediction plus usable feature importance.", "doc-mealf-arch"],
    ["Decision Tree", "An if–then flowchart. Chosen by MEALF because its rules can be shown to a teacher.", "doc-mealf-arch"],
    ["LIME", "Explains one prediction by perturbing the input and watching the output move.", "doc-mealf-arch"],
    ["SHAP", "Assigns each feature a fair contribution to a prediction, using Shapley values.", "doc-mealf-arch"],
    ["Fuzzy set", "A set with degrees of membership from 0 to 1. A learner can be 0.6 Known and 0.4 Insufficiently Known.", "doc-fuzzy-arch"],
    ["Membership function", "The curve that turns a score into membership degrees. The paper uses trapezoidal shapes.", "doc-fuzzy-arch"],
    ["Fuzzy inference", "Applying fuzzy rules to membership values to reach a conclusion — here, an updated knowledge estimate.", "doc-fuzzy-arch"],
    ["Reinforcement learning", "Learning from reward: try an action, observe the result, update the value of that action.", "doc-ela-arch"],
    ["Q-learning", "Stores Q(state, action); updates it toward the reward. ELA uses incremental averaging.", "doc-ela-arch"],
    ["State (RL)", "The situation the agent is in. In ELA: estimated knowledge level × inferred sentiment.", "doc-ela-arch"],
    ["Action (RL)", "What the agent can do. In ELA: the tutoring strategy / which agent to invoke.", "doc-ela-arch"],
    ["Reward (RL)", "The score for an outcome. ELA: +1 positive, 0 neutral, −1 negative.", "doc-ela-arch"],
    ["Policy (RL)", "The learned rule mapping states to actions. Stored in PostgreSQL and consulted by the router.", "doc-ela-arch"],
    ["Confidence gating", "Use the learned policy only when evidence is sufficient; otherwise use safe heuristics.", "doc-ela-arch"],
    ["Multi-agent system", "Several specialised agents cooperating. ELA splits tutoring into pedagogical, technical, analysis, empathetic, and ethical roles.", "doc-ela-arch"],
    ["Orchestration", "The coordination layer that routes work between services. ELA uses n8n.", "doc-ela-arch"],
    ["Microservices", "Small independent services, each deployable alone. One can be replaced without stopping the system.", "doc-ela-arch"],
    ["Container", "A packaged app plus its dependencies. Docker containers make ELA's components portable.", "doc-ela-arch"],
    ["Webhook", "An HTTP callback that pushes data from one service to another when an event happens.", "doc-ela-arch"],
    ["Human-in-the-loop", "A person can review, adjust, or override the system's decision. MEALF makes this structural.", "doc-compare"],
    ["Quasi-experimental", "Compares groups without randomising every factor — students randomised, teachers and classes not.", "doc-mealf-method"],
    ["Effect size (d)", "The size of a difference in standard-deviation units. MEALF: d = 1.11, a large effect.", "doc-mealf-results"],
    ["p-value", "The chance of a result this extreme if there were no effect. Below .05 is conventionally significant.", "doc-fuzzy-results"],
    ["Convergent parallel design", "Collect quantitative and qualitative data at the same time, then interpret them together.", "doc-mealf-method"],
    ["Likert scale", "An ordered 1–5 response scale. Common in usability questionnaires; technically ordinal.", "doc-ela-method"],
    ["Dropout rate", "Share of learners who stop using the system. Fuzzy ITS: 14.29% vs 32.86%.", "tab-2-21"],
    ["IEEE Ethically Aligned Design", "An ethics framework for autonomous systems; ELA maps its architecture onto it.", "doc-ela-arch"],
    ["CEFR B1–B2", "Intermediate language proficiency bands; MEALF's eligibility window.", "doc-mealf-method"],
    ["Scaffolding", "Temporary support that is withdrawn as competence grows.", "doc-mealf-arch"],
    ["Metacognition", "Knowing what you know and choosing how to learn it. MEALF measured reading-strategy awareness.", "doc-mealf-results"]
  ];

  /* ---------- fit finder ---------- */
  const finder = [
    {
      tag: "Scenario A",
      title: "We already run Moodle and need help this term",
      short: "Existing LMS, limited time, many students",
      pick: "ELA Tutor",
      why: "It is the only one designed to sit inside an existing Moodle installation. Docker + microservices + n8n mean it can be deployed without rebuilding the LMS, and Moodle supplies the course context. Accept the trade-off: the learning evidence is the weakest of the three.",
      ref: "doc-compare"
    },
    {
      tag: "Scenario B",
      title: "Teachers must see why, and we can afford sensors",
      short: "Transparency, teacher control, rich evidence",
      pick: "MEALF",
      why: "MEALF is built around evidence and explanation: multimodal collection, LIME/SHAP, confidence, and a teacher accept/modify/reject loop. It has the strongest measured learning gain — but also the heaviest infrastructure and training burden.",
      ref: "doc-compare"
    },
    {
      tag: "Scenario C",
      title: "One programming course, tight budget, clear prerequisites",
      short: "Low cost, narrow domain, fast sequencing",
      pick: "Fuzzy ITS",
      why: "The fuzzy ITS is the lightest architecture: a student model, a rule base, and a sequencer. It gives the cleanest controlled comparison and strong efficiency gains. It will not generalise easily, and it has no teacher or explanation interface.",
      ref: "doc-compare"
    }
  ];

  /* ---------- search index ---------- */
  const search = [
    ["Start here", "start", "overview how to use the guide"],
    ["The one loop", "loop", "learner model decision interface feedback"],
    ["Teacher's primer", "foundations", "concepts definitions primer"],
    ["Adaptive learning vs ITS vs LMS", "f-its", "adaptive learning intelligent tutoring system lms"],
    ["The learner model", "f-model", "student model knowledge state"],
    ["Domain model and dependencies", "f-domain", "concept dependencies prerequisite"],
    ["Rules, ML, and RL", "f-intelligence", "where intelligence lives"],
    ["Explainable AI", "f-xai", "lime shap random forest decision tree"],
    ["Fuzzy logic", "f-fuzzy", "membership sets inference"],
    ["Reinforcement learning", "f-rl", "q-learning reward policy state action"],
    ["Multi-agent systems", "f-mas", "agents orchestration microservices docker"],
    ["Reading the evidence", "f-research", "p value effect size likert t-test"],
    ["Study 1 — MEALF", "mealf", "boumediene algeria efl multimodal"],
    ["MEALF methodology", "mealf-method", "quasi experimental 100 students 16 weeks"],
    ["MEALF architecture", "mealf-arch", "five layers collection xai recommendation interface feedback"],
    ["Trace a MEALF learner", "mealf-trace", "walkthrough example amina"],
    ["MEALF results", "mealf-results", "12.4 7.1 effect size profiles"],
    ["MEALF strengths and limits", "mealf-limits", "ledger limitations infrastructure"],
    ["Study 2 — ELA Tutor", "ela", "lopez goyez moodle spain"],
    ["ELA methodology", "ela-method", "150 students questionnaire likert simulation"],
    ["ELA architecture", "ela-arch", "router agents middleware n8n docker"],
    ["The agent cast", "ela-agents", "pedagogical technical analysis empathetic ethical"],
    ["ELA reinforcement learning", "ela-rl", "meta agent q learning reward"],
    ["Trace a message", "ela-trace", "walkthrough recursion"],
    ["ELA results", "ela-results", "3.77 3.82 3.90 q scores"],
    ["ELA strengths and limits", "ela-limits", "simulation learning outcomes"],
    ["Study 3 — Fuzzy ITS", "fuzzy", "chrysafiadi greece programming"],
    ["Fuzzy methodology", "fuzzy-method", "140 students two groups six weeks"],
    ["Fuzzy architecture", "fuzzy-arch", "six components inference rules"],
    ["Fuzzy logic in four steps", "fuzzy-steps", "score membership inference sequence"],
    ["Trace a fuzzy learner", "fuzzy-trace", "73 score example"],
    ["Fuzzy results", "fuzzy-results", "8.31 7.15 interactions dropout"],
    ["Fuzzy strengths and limits", "fuzzy-limits", "fixed rules single input"],
    ["Comparison Lab", "compare", "head to head matrix"],
    ["The common skeleton", "compare-skeleton", "five parts all three"],
    ["Structure comparison", "compare-structure", "table 4.1"],
    ["Components and technology", "compare-tech", "table 4.2 table 4.4 stack"],
    ["Data flow comparison", "compare-flow", "table 4.3 stages"],
    ["Strengths and limitations", "compare-ledger", "trade-offs"],
    ["Which architecture fits?", "compare-fit", "decision guide scenario"],
    ["No overall winner", "compare-discussion", "fit for purpose"],
    ["Synthesis", "synthesis", "summary conclusion recommendations"],
    ["Recommendations per system", "recs", "mealf ela fuzzy next steps"],
    ["Future system blueprint", "blueprint", "combine strengths"],
    ["Exam room", "exam", "quiz flashcards glossary"],
    ["Quiz", "quiz", "test yourself multiple choice"],
    ["Flashcards", "flashcards", "terms review"],
    ["Glossary", "glossary", "definitions"],
    ["Reference library", "refs", "pages figures tables sources"],
    ["Cheat sheet", "cheat", "one page summary"],
    ["Compare data flow", "compare-flow", "pipeline request loop"]
  ];

  return { refs, glossary, diagrams, quiz, flashcards, finder, search };
})();
