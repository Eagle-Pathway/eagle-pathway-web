export type ResourceBlock =
  | { type: 'p'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export type ResourceSection = {
  heading: string;
  level: 1 | 2;
  blocks: ResourceBlock[];
};

export type ResourceDoc = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category:
    | 'Standards & Training'
    | 'Evaluation & Diagnostics'
    | 'Planning & Session Tools'
    | 'Family & Reporting';
  badge: string;
  audience: string;
  readTime: string;
  docxUrl: string;
  withheldNote: string;
  sections: ResourceSection[];
};

export const resourceCategories: Array<{
  title: ResourceDoc['category'];
  code: string;
  description: string;
}> = [
  {
    title: 'Standards & Training',
    code: '01',
    description:
      'Universal instructional, safeguarding, and lesson-cycle standards plus the 15-hour Eagle Tutor Academy syllabus.',
  },
  {
    title: 'Evaluation & Diagnostics',
    code: '02',
    description:
      'Candidate demo rubric, weighted selection criteria, and the curriculum-neutral Learner Baseline & Diagnostic Toolkit.',
  },
  {
    title: 'Planning & Session Tools',
    code: '03',
    description:
      'Editable Individual Learning Plan, weekly session records, and single-lesson Tutor Session Plan & Reflection templates.',
  },
  {
    title: 'Family & Reporting',
    code: '04',
    description:
      'Evidence-based Monthly Learner Progress Report template and the Family & Learner Guide setting clear expectations.',
  },
];

export const supportedCurricula = [
  'Ethiopian National Curriculum',
  'Cambridge (IGCSE / O & A Levels)',
  'Pearson Edexcel',
  'IB & American Curricula',
  'SAT / IELTS / Exam Prep',
  'All Grades · Online & In-Person',
];

export const resourcesData: ResourceDoc[] = [
  {
    "slug": "teaching-and-learning-standards",
    "number": "01",
    "title": "Universal Teaching & Practice Standards",
    "subtitle": "Minimum expectations for safe, effective, evidence-informed tutoring across Ethiopian, Cambridge, Pearson, and other approved curricula.",
    "category": "Standards & Training",
    "badge": "Core Standard · v3.0",
    "audience": "All Eagle Tutors & Coordinators",
    "readTime": "7 min read",
    "docxUrl": "/resources/docs/01_Universal_Teaching_and_Practice_Standards_v3.docx",
    "withheldNote": "All 9 sections — including the 8 non-negotiable standards, 6-stage Eagle lesson cycle, differentiation, safeguarding, parent communication, and session record fields — are published in full. Internal draft footer markers were replaced for public release.",
    "sections": [
      {
        "heading": "1. Purpose and application",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "These standards define the minimum quality of tutoring delivered under Eagle Tutorials Services. They apply to Ethiopian, Cambridge, Pearson and other approved curricula; all grade levels and subjects; one-to-one and small-group instruction; and in-person or online delivery."
          },
          {
            "type": "p",
            "text": "The standards are curriculum-neutral. Tutors must verify the learner’s actual syllabus, subject specification, school sequence, textbook edition and current learning outcomes before planning instruction."
          }
        ]
      },
      {
        "heading": "2. Non-negotiable teaching standards",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "STANDARD",
              "TUTOR PRACTICE",
              "EVIDENCE EAGLE MAY REVIEW"
            ],
            "rows": [
              [
                "Curriculum alignment",
                "Teach the correct curriculum, qualification, grade, subject, syllabus version and learning outcome.",
                "Lesson plan identifies the syllabus/topic and intended competency."
              ],
              [
                "Clear learning goals",
                "State one or two observable objectives in language the learner understands.",
                "Learner can explain what they are learning and demonstrate it."
              ],
              [
                "Accurate subject knowledge",
                "Use correct concepts, terminology, methods, notation and examples; acknowledge and correct uncertainty.",
                "Subject review, worked examples and student responses."
              ],
              [
                "Active learning",
                "Make the learner think, explain, practise and solve; avoid tutor-only talking.",
                "Student work, questioning and independent attempts."
              ],
              [
                "Responsive teaching",
                "Use evidence of prior knowledge and misconceptions to adapt pace and explanation.",
                "Diagnostic notes, hinge questions and next-step decisions."
              ],
              [
                "Feedback for improvement",
                "Give specific feedback that identifies what is correct, what needs work and what to do next.",
                "Marked work, verbal feedback notes and revised attempts."
              ],
              [
                "Professional conduct",
                "Be punctual, prepared, respectful, reliable and within agreed communication boundaries.",
                "Attendance, preparation and parent feedback."
              ],
              [
                "Safeguarding and privacy",
                "Protect learner dignity, safety and personal information; follow approved escalation procedures.",
                "Consent records, secure handling and incident escalation where required."
              ]
            ]
          }
        ]
      },
      {
        "heading": "3. Eagle lesson cycle",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "STAGE",
              "PURPOSE",
              "POSSIBLE ACTIVITIES"
            ],
            "rows": [
              [
                "Connect and retrieve",
                "Activate prior learning and check retention.",
                "Short recall questions, retrieval grid, verbal recap."
              ],
              [
                "Diagnose",
                "Identify prerequisite gaps before new instruction.",
                "Hinge question, short task, misconception probe."
              ],
              [
                "Explain and model",
                "Make thinking visible and accurate.",
                "Worked example, think-aloud, demonstration, text or visual model."
              ],
              [
                "Guide practice",
                "Support successful practice with gradually reduced prompts.",
                "Scaffolded questions, prompts, feedback, guided discussion."
              ],
              [
                "Independent practice",
                "Check whether the learner can perform without step-by-step help.",
                "Exam-style task, written response, problem or performance."
              ],
              [
                "Check and close",
                "Measure the objective and set the next action.",
                "Exit ticket, self-assessment, homework and recap."
              ]
            ]
          }
        ]
      },
      {
        "heading": "4. Planning and assessment",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Before each lesson, review the learner’s plan, previous work, current school coverage and agreed objective.",
              "Prepare an explanation/model, guided practice, independent task and a short check for understanding.",
              "Use diagnostic assessment before or at the start of a programme; formative checks during lessons; periodic comparable progress checks; and endline review where appropriate.",
              "Interpret scores in context. A score alone is not a diagnosis or a complete description of ability.",
              "Keep a record of topics covered, evidence of learning, misconceptions, homework and next steps."
            ]
          }
        ]
      },
      {
        "heading": "5. Differentiation and learner inclusion",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Adjust explanation, pace, language, examples, task difficulty and scaffolding to the learner’s demonstrated needs.",
              "Provide appropriate challenge for advanced learners while securing prerequisite understanding where gaps exist.",
              "Use accessible materials and reasonable adjustments where agreed with the family and consistent with the learning context.",
              "Do not assume a learner’s needs, diagnosis, motivation or home circumstances from a single behaviour or score."
            ]
          }
        ]
      },
      {
        "heading": "6. Safeguarding, boundaries and confidentiality",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Treat every learner with dignity. No humiliation, threats, discriminatory language, intimidation or physical punishment.",
              "Maintain professional boundaries. For minors, use parent/guardian-visible communication channels approved by Eagle.",
              "Obtain appropriate parent/guardian consent for tutoring, data collection and any recording. Recording is not a default requirement.",
              "Share student information only with authorized people who need it for the educational service. Use secure storage and minimum necessary data.",
              "Report safety concerns promptly to Eagle’s designated safeguarding contact. Do not investigate allegations independently."
            ]
          }
        ]
      },
      {
        "heading": "7. Parent communication and quality review",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Agree goals, schedule, fees, attendance expectations, communication channels and cancellation arrangements before lessons begin.",
              "Report observed strengths, gaps, attendance, practice and next steps. Distinguish evidence from opinion and avoid guaranteed-score claims.",
              "Escalate repeated missed sessions, distress, persistent non-completion or lack of progress to the academic coordinator.",
              "Where practice falls below standard, agree coaching, observation and reassessment. Pause or change assignments when a critical subject, conduct or safeguarding concern requires it."
            ]
          }
        ]
      },
      {
        "heading": "8. Tutor session record — minimum fields",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "FIELD",
              "TUTOR RECORDS"
            ],
            "rows": [
              [
                "Learner / date / duration / mode",
                "_______________________________________________"
              ],
              [
                "Curriculum / grade / subject / syllabus or text version",
                "_______________________________________________"
              ],
              [
                "Topic and measurable objective",
                "_______________________________________________"
              ],
              [
                "Prior knowledge / diagnostic evidence",
                "_______________________________________________"
              ],
              [
                "Teaching approach and learner practice",
                "_______________________________________________"
              ],
              [
                "Exit check / evidence of understanding",
                "_______________________________________________"
              ],
              [
                "Misconception / support needed",
                "_______________________________________________"
              ],
              [
                "Homework / next lesson action",
                "_______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "9. Status and source note",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "This is an internal Eagle operational framework. It is not a government-issued standard, an accreditation, or a teaching licence. Eagle should review it periodically against applicable local law, safeguarding requirements and current curriculum specifications."
          },
          {
            "type": "p",
            "text": "Practice references: Stanford National Student Support Accelerator, Tutoring Quality Standards and Tutor Training Toolkit (nssa.stanford.edu); Education Endowment Foundation, Metacognition and Self-Regulated Learning guidance (educationendowmentfoundation.org.uk)."
          }
        ]
      }
    ]
  },
  {
    "slug": "tutor-academy-curriculum",
    "number": "02",
    "title": "Eagle Tutor Academy (15-Hour Curriculum)",
    "subtitle": "Eight-module 15-hour foundation training workbook, completion thresholds (80% check, 75% micro-teach), post-course practicum, and reflection.",
    "category": "Standards & Training",
    "badge": "15-Hour Syllabus · v3.0",
    "audience": "New & Onboarding Tutors",
    "readTime": "8 min read",
    "docxUrl": "/resources/docs/02_Eagle_Tutor_Academy_15_Hour_Curriculum_v3.docx",
    "withheldNote": "Internal facilitator preparation notes were withheld from the public tutor copy. Programme purpose, learning outcomes, all 8 modules, guided delivery structure, completion thresholds, subject practicum, and tutor reflection are preserved verbatim.",
    "sections": [
      {
        "heading": "Programme purpose",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Equip subject-knowledgeable tutors with practical skills to plan, teach, assess and improve learning. This foundation course is followed by a subject-specific practicum. Completing the foundation course does not automatically authorize a tutor to teach every subject or grade."
          }
        ]
      },
      {
        "heading": "Learning outcomes",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Write measurable, curriculum-aligned learning objectives.",
              "Diagnose prerequisite knowledge and interpret student errors.",
              "Plan and deliver a structured lesson with explanation, modelling, guided and independent practice.",
              "Use retrieval practice, spaced review and actionable feedback.",
              "Create formative assessments and adapt instruction from evidence.",
              "Deliver safely and professionally in person and online."
            ]
          }
        ]
      },
      {
        "heading": "15-hour course map",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "MODULE",
              "HOURS",
              "CORE CONTENT",
              "PRACTICAL OUTPUT"
            ],
            "rows": [
              [
                "1. What teaching is",
                "1.5",
                "Learning versus content coverage; tutor role; measurable objectives.",
                "Rewrite three vague goals as observable objectives."
              ],
              [
                "2. Understanding learners",
                "2",
                "Prior knowledge, misconceptions, language, confidence and learner variability.",
                "Build a short prerequisite diagnostic for one topic."
              ],
              [
                "3. Lesson planning",
                "2",
                "Objective, retrieval, modelling, practice, assessment and homework.",
                "Prepare a complete lesson plan."
              ],
              [
                "4. Explanation and questioning",
                "2",
                "Clear explanations, worked examples, probing and hinge questions.",
                "Deliver a 10-minute micro-teach."
              ],
              [
                "5. Assessment and feedback",
                "2",
                "Diagnostic, formative and summative assessment; marking; feedback.",
                "Create an aligned assessment and feedback sample."
              ],
              [
                "6. Learning science",
                "1.5",
                "Retrieval, spaced practice, interleaving and metacognition.",
                "Plan a two-week retrieval and review sequence."
              ],
              [
                "7. Delivery and learning tools",
                "1.5",
                "Boardwork, materials, online tools, accessibility and low-bandwidth backup.",
                "Prepare a delivery setup and backup plan."
              ],
              [
                "8. Professionalism and safeguarding",
                "1.5",
                "Boundaries, confidentiality, parent contact, consent and escalation.",
                "Complete case scenarios and sign the code of conduct."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Suggested 15-hour delivery structure",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "The facilitator may deliver this as a two-day intensive or a sequence of shorter sessions. Keep the total at 15 guided hours and record attendance. Breaks are additional and do not count toward guided hours."
          }
        ]
      },
      {
        "heading": "Assessment and completion requirements",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "COMPONENT",
              "EVIDENCE",
              "PASS REQUIREMENT"
            ],
            "rows": [
              [
                "Attendance",
                "Attendance record",
                "At least 13.5 of 15 hours; missed modules must be made up."
              ],
              [
                "Module outputs",
                "Eight practical outputs",
                "All submitted and marked satisfactory or revised."
              ],
              [
                "Knowledge check",
                "20-question quiz",
                "At least 80%."
              ],
              [
                "Micro-teach",
                "Observed 10–15 minute lesson segment",
                "At least 75% on the Eagle demo rubric; no critical subject or safeguarding failure."
              ],
              [
                "Professional conduct",
                "Signed code and scenario responses",
                "Safeguarding-critical scenarios handled correctly."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Post-course subject practicum",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Select the exact curriculum, qualification, grade, subject, syllabus version and learning outcome.",
              "Complete a subject knowledge assessment appropriate to that teaching range.",
              "Prepare two lesson plans and an aligned diagnostic or exit assessment.",
              "Teach an observed lesson to a learner or peer group.",
              "Receive coaching and teach a second observed lesson if required.",
              "Approve only the subject and grade range demonstrated."
            ]
          }
        ]
      },
      {
        "heading": "Tutor reflection",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PROMPT",
              "TUTOR RESPONSE"
            ],
            "rows": [
              [
                "One teaching habit I will change",
                "____________________________________________________________"
              ],
              [
                "One questioning technique I will use",
                "____________________________________________________________"
              ],
              [
                "How I will check independent understanding",
                "____________________________________________________________"
              ],
              [
                "How I will protect learner privacy and safety",
                "____________________________________________________________"
              ],
              [
                "My next practice goal",
                "____________________________________________________________"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "tutor-assessment-rubric",
    "number": "03",
    "title": "Tutor Selection, Assessment & Demo Rubric",
    "subtitle": "Recruitment sequence, 9-criterion weighted demonstration rubric, 4-point rating scale, and clear approval and safeguarding thresholds.",
    "category": "Evaluation & Diagnostics",
    "badge": "Candidate Guide · v3.0",
    "audience": "Prospective & Onboarding Tutors",
    "readTime": "6 min read",
    "docxUrl": "/resources/docs/03_Tutor_Selection_Assessment_and_Demo_Rubric_v3.docx",
    "withheldNote": "Internal candidate intake forms (Section A) and evaluator-only observation and scoring sign-off worksheets (Section F) are withheld publicly. Sections B–E (assessment sequence, rubric weights, rating scale, and decision rules) are preserved verbatim.",
    "sections": [
      {
        "heading": "B. Assessment sequence",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Review CV, qualifications, teaching history, subject and grade claims, references where relevant, and suitability for working with learners.",
              "Administer a subject knowledge test appropriate to the exact subject and teaching range.",
              "Ask the candidate to submit a lesson plan before the demonstration.",
              "Observe a 20–30 minute demonstration, or a 45–60 minute full lesson. Use consistent instructions and conditions for comparable candidates.",
              "Ask the candidate to respond to a sample learner misconception and design an exit check.",
              "Score the evidence, discuss strengths and risks, and record a decision with conditions."
            ]
          }
        ]
      },
      {
        "heading": "C. Weighted demonstration rubric",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "CRITERION",
              "WEIGHT",
              "EVIDENCE TO LOOK FOR"
            ],
            "rows": [
              [
                "Subject accuracy and depth",
                "20",
                "Correct concepts, terminology, methods, notation and examples; identifies and corrects errors."
              ],
              [
                "Curriculum and objective alignment",
                "10",
                "Accurate syllabus/grade alignment; observable objective; suitable level and sequence."
              ],
              [
                "Explanation and modelling",
                "15",
                "Clear, coherent explanation; makes thinking visible; appropriate examples and representations."
              ],
              [
                "Questioning and learner engagement",
                "10",
                "Probing and hinge questions; wait time; checks learner thinking; learner actively participates."
              ],
              [
                "Guided and independent practice",
                "10",
                "Suitable progression; scaffolding reduces; learner demonstrates independent work."
              ],
              [
                "Assessment and feedback",
                "15",
                "Checks objective; diagnoses errors; feedback is specific and gives a next step."
              ],
              [
                "Lesson structure and pacing",
                "10",
                "Prepared, purposeful sequence; transitions and timing support learning."
              ],
              [
                "Communication and professionalism",
                "5",
                "Respectful language, punctuality, clarity and appropriate boundaries."
              ],
              [
                "Reflection and adaptability",
                "5",
                "Responds constructively to feedback and adjusts explanation or task."
              ]
            ]
          }
        ]
      },
      {
        "heading": "D. Rating scale",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "RATING",
              "DESCRIPTOR",
              "SCORING GUIDE"
            ],
            "rows": [
              [
                "4 — Strong",
                "Consistently effective; no material weakness.",
                "90–100% of criterion weight"
              ],
              [
                "3 — Meets standard",
                "Effective overall; minor coaching needs.",
                "75–89% of criterion weight"
              ],
              [
                "2 — Developing",
                "Partial evidence; clear improvement needed.",
                "50–74% of criterion weight"
              ],
              [
                "1 — Unsatisfactory",
                "Insufficient or inaccurate evidence.",
                "0–49% of criterion weight"
              ]
            ]
          }
        ]
      },
      {
        "heading": "E. Decision rules",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "OUTCOME",
              "RULE",
              "NEXT STEP"
            ],
            "rows": [
              [
                "Approved",
                "80–100/100, subject knowledge test passed, no critical failure.",
                "Approve only for the assessed subject and grade range; set a coaching goal."
              ],
              [
                "Conditionally approved",
                "70–79/100, no critical failure.",
                "Targeted coaching and second demo; no independent assignment until cleared."
              ],
              [
                "Not approved",
                "Below 70, subject knowledge not passed, or material concerns.",
                "Do not assign; provide concise feedback where appropriate."
              ],
              [
                "Critical failure",
                "Serious subject inaccuracy, safeguarding or professional conduct breach.",
                "Stop assessment or assignment and escalate under Eagle procedures."
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "learner-baseline-diagnostic-toolkit",
    "number": "04",
    "title": "Learner Baseline & Diagnostic Toolkit",
    "subtitle": "Universal framework for identifying starting points, prerequisite gaps, misconception patterns, and first goals across subjects and curricula.",
    "category": "Evaluation & Diagnostics",
    "badge": "Diagnostic Toolkit · v3.0",
    "audience": "Tutors & Academic Coordinators",
    "readTime": "7 min read",
    "docxUrl": "/resources/docs/04_Learner_Baseline_and_Diagnostic_Toolkit_v3.docx",
    "withheldNote": "All 9 toolkit sections — including pre-testing checks, recommended diagnostic blueprint, topic evidence sheets, interpretation guide, learner reflection, and baseline summary — are published in full.",
    "sections": [
      {
        "heading": "1. Purpose",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Use this toolkit to establish what a learner currently knows and can do, identify prerequisite gaps, and decide what to teach first. It is a planning instrument, not a school examination, clinical assessment or diagnosis."
          }
        ]
      },
      {
        "heading": "2. Before testing",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Confirm the learner’s age/grade, curriculum, qualification, subject, syllabus version and current school coverage.",
              "Ask the learner or parent which units/topics have already been taught and which are currently being studied.",
              "Clarify the assessment purpose and explain that the diagnostic is used to plan support, not to label the learner.",
              "Provide reasonable time, language and accessibility adjustments where appropriate.",
              "Use only questions that are original, licensed or otherwise permitted. Record source and permissions for reused items."
            ]
          }
        ]
      },
      {
        "heading": "3. Recommended diagnostic blueprint",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "COMPONENT",
              "SUGGESTED SHARE",
              "WHAT IT CHECKS"
            ],
            "rows": [
              [
                "Prerequisite knowledge",
                "20–25%",
                "Foundational concepts and skills needed for the selected topic."
              ],
              [
                "Current taught content",
                "40–50%",
                "Understanding of topics already covered at school."
              ],
              [
                "Application and reasoning",
                "15–20%",
                "Ability to apply, explain, compare, justify or transfer learning."
              ],
              [
                "Exam / performance technique",
                "10–15%",
                "Command words, method, written communication, practical or timed response as relevant."
              ]
            ]
          },
          {
            "type": "p",
            "text": "Adjust the blueprint to the subject and assessment purpose. Do not test large amounts of untaught content and then report it as a learner weakness."
          }
        ]
      },
      {
        "heading": "4. Assessment construction checklist",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Map every item to a topic, learning outcome or skill.",
              "Use a suitable mix of recall, understanding, application and reasoning.",
              "Include a range of accessible and appropriately challenging items.",
              "State marks, expected response and marking guidance before administration.",
              "Avoid ambiguous wording, cultural assumptions and irrelevant language complexity.",
              "Check that the assessment samples the intended skills and is not too long for the learner."
            ]
          }
        ]
      },
      {
        "heading": "5. Learner and assessment record",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "FIELD",
              "RECORD"
            ],
            "rows": [
              [
                "Learner ID / name (store securely)",
                "_______________________________________________"
              ],
              [
                "Age / grade / school",
                "_______________________________________________"
              ],
              [
                "Curriculum / qualification / subject",
                "_______________________________________________"
              ],
              [
                "Syllabus version / textbook / source",
                "_______________________________________________"
              ],
              [
                "Topics already covered (confirmed)",
                "_______________________________________________"
              ],
              [
                "Assessment date / duration / assessor",
                "_______________________________________________"
              ],
              [
                "Adjustments / conditions",
                "_______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "6. Topic-level evidence sheet",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "TOPIC / SKILL",
              "ITEMS / MARKS",
              "RESULT",
              "EVIDENCE / MISCONCEPTION",
              "NEXT ACTION"
            ],
            "rows": [
              [
                "________________",
                "________",
                "____ / ____",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________",
                "____ / ____",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________",
                "____ / ____",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________",
                "____ / ____",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________",
                "____ / ____",
                "________________________",
                "________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "7. Interpretation guide",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "EVIDENCE PATTERN",
              "POSSIBLE INTERPRETATION",
              "INSTRUCTIONAL RESPONSE"
            ],
            "rows": [
              [
                "Secure and consistent",
                "Learner demonstrates the target skill across more than one item or context.",
                "Move forward; revisit through spaced retrieval."
              ],
              [
                "Correct with prompting",
                "Understanding may be emerging but not yet independent.",
                "Model again, reduce prompts gradually and retest."
              ],
              [
                "Repeated misconception",
                "A specific concept or procedure may be misunderstood.",
                "Identify prerequisite, explain using another representation and practise."
              ],
              [
                "Inconsistent performance",
                "Could reflect recall, attention, language, timing or unfamiliar format.",
                "Gather more evidence before drawing conclusions; vary item format."
              ],
              [
                "Not attempted / blank",
                "Reason is unknown from the response alone.",
                "Ask the learner what blocked them; check confidence, comprehension and time."
              ]
            ]
          }
        ]
      },
      {
        "heading": "8. Learner reflection prompts",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PROMPT",
              "LEARNER RESPONSE"
            ],
            "rows": [
              [
                "Which part felt easiest? What helped?",
                "____________________________________________________________"
              ],
              [
                "Which part felt hardest? What made it difficult?",
                "____________________________________________________________"
              ],
              [
                "What topic would you like explained again?",
                "____________________________________________________________"
              ],
              [
                "How confident do you feel about this subject today? Why?",
                "____________________________________________________________"
              ],
              [
                "What would help you practise between lessons?",
                "____________________________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "9. Baseline summary and next steps",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "AREA",
              "SUMMARY"
            ],
            "rows": [
              [
                "Current strengths",
                "____________________________________________________________"
              ],
              [
                "Priority learning gaps",
                "____________________________________________________________"
              ],
              [
                "Prerequisite skills to revisit",
                "____________________________________________________________"
              ],
              [
                "Topics ready for extension",
                "____________________________________________________________"
              ],
              [
                "Recommended first learning goals",
                "____________________________________________________________"
              ],
              [
                "Suggested review date",
                "________________________"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Scoring note: Report raw marks and percentages only where the assessment supports them. Avoid presenting one diagnostic score as a fixed measure of ability. Compare future results only when content coverage, difficulty and conditions are reasonably comparable."
          }
        ]
      }
    ]
  },
  {
    "slug": "student-individual-learning-plan",
    "number": "05",
    "title": "Individual Learning Plan & Session Record",
    "subtitle": "Editable working plan connecting baseline evidence, observable learning goals, teaching strategies, lesson records, and periodic reviews.",
    "category": "Planning & Session Tools",
    "badge": "Fillable DOCX · v3.0",
    "audience": "Tutors, Parents & Learners",
    "readTime": "Template · 7 Sections",
    "docxUrl": "/resources/docs/05_Individual_Learning_Plan_and_Session_Record_v3.docx",
    "withheldNote": "All sections (A–G) are published in full. Completed learner plans remain confidential and are shared only with the family and authorized Eagle academic staff.",
    "sections": [
      {
        "heading": "A. Learner profile and programme details",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "FIELD",
              "DETAILS"
            ],
            "rows": [
              [
                "Learner name / ID",
                "_______________________________________________"
              ],
              [
                "Parent / guardian contact (secure record)",
                "_______________________________________________"
              ],
              [
                "Grade / school / curriculum / qualification",
                "_______________________________________________"
              ],
              [
                "Subject / tutor",
                "_______________________________________________"
              ],
              [
                "Start date / review date",
                "_______________________________________________"
              ],
              [
                "Agreed schedule / delivery mode",
                "_______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "B. Starting point",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "TOPIC / COMPETENCY",
              "BASELINE EVIDENCE",
              "CURRENT STATUS",
              "PRIORITY"
            ],
            "rows": [
              [
                "________________________",
                "________________________",
                "Secure / Developing / Needs support",
                "High / Medium / Low"
              ],
              [
                "________________________",
                "________________________",
                "Secure / Developing / Needs support",
                "High / Medium / Low"
              ],
              [
                "________________________",
                "________________________",
                "Secure / Developing / Needs support",
                "High / Medium / Low"
              ],
              [
                "________________________",
                "________________________",
                "Secure / Developing / Needs support",
                "High / Medium / Low"
              ]
            ]
          }
        ]
      },
      {
        "heading": "C. Learning goals",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "GOAL (OBSERVABLE)",
              "STARTING EVIDENCE",
              "SUCCESS CRITERIA",
              "REVIEW DATE"
            ],
            "rows": [
              [
                "1. ____________________",
                "________________",
                "________________",
                "__________"
              ],
              [
                "2. ____________________",
                "________________",
                "________________",
                "__________"
              ],
              [
                "3. ____________________",
                "________________",
                "________________",
                "__________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "D. Teaching and practice plan",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PRIORITY SKILL / TOPIC",
              "TUTOR STRATEGY / MODEL",
              "STUDENT PRACTICE",
              "FREQUENCY / RESOURCE"
            ],
            "rows": [
              [
                "________________",
                "________________________",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________________________",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________________________",
                "________________________",
                "________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "E. Session record — duplicate for each lesson",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "FIELD",
              "TUTOR ENTRY"
            ],
            "rows": [
              [
                "Date / duration / mode",
                "_______________________________________________"
              ],
              [
                "Topic and lesson objective",
                "_______________________________________________"
              ],
              [
                "Prior learning retrieval / diagnostic",
                "_______________________________________________"
              ],
              [
                "Explanation, model or activity used",
                "_______________________________________________"
              ],
              [
                "Student independent work / evidence",
                "_______________________________________________"
              ],
              [
                "Exit check / result",
                "_______________________________________________"
              ],
              [
                "Misconception or difficulty observed",
                "_______________________________________________"
              ],
              [
                "Homework / practice agreed",
                "_______________________________________________"
              ],
              [
                "Next lesson action",
                "_______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "F. Review and adjustment",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "REVIEW QUESTION",
              "EVIDENCE / DECISION"
            ],
            "rows": [
              [
                "Which goals have been achieved?",
                "____________________________________________________________"
              ],
              [
                "What has improved since baseline?",
                "____________________________________________________________"
              ],
              [
                "Which gaps remain?",
                "____________________________________________________________"
              ],
              [
                "What should change in teaching or practice?",
                "____________________________________________________________"
              ],
              [
                "Are frequency or resources still appropriate?",
                "____________________________________________________________"
              ],
              [
                "Next review date and owner",
                "____________________________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "G. Acknowledgement",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "This plan is a working educational record. It should be shared only with the learner, parent/guardian and authorized Eagle staff who need it."
          },
          {
            "type": "table",
            "headers": [
              "ROLE",
              "NAME / SIGNATURE / DATE"
            ],
            "rows": [
              [
                "Tutor",
                "_______________________________________________"
              ],
              [
                "Learner (age-appropriate acknowledgement)",
                "_______________________________________________"
              ],
              [
                "Parent / guardian",
                "_______________________________________________"
              ],
              [
                "Eagle academic coordinator",
                "_______________________________________________"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "parent-monthly-progress-report",
    "number": "06",
    "title": "Monthly Learner Progress Report",
    "subtitle": "Clear, evidence-based monthly family update template covering topic progress, assessments, habits, strengths, and next-month goals.",
    "category": "Family & Reporting",
    "badge": "Fillable DOCX · v3.0",
    "audience": "Tutors, Parents & Coordinators",
    "readTime": "Template · 8 Sections",
    "docxUrl": "/resources/docs/06_Monthly_Learner_Progress_Report_v3.docx",
    "withheldNote": "All reporting sections (1–8) and the interpretation disclaimer are published in full as an editable template.",
    "sections": [
      {
        "heading": "Learner and reporting details",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "FIELD",
              "DETAILS"
            ],
            "rows": [
              [
                "Learner name / ID",
                "_______________________________________________"
              ],
              [
                "Grade / curriculum / subject(s)",
                "_______________________________________________"
              ],
              [
                "Reporting period",
                "_______________________________________________"
              ],
              [
                "Tutor(s)",
                "_______________________________________________"
              ],
              [
                "Lessons planned / attended / missed",
                "________ / ________ / ________"
              ],
              [
                "Report date",
                "_______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "1. Executive summary",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Overall progress this month (brief, factual summary):"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________"
          }
        ]
      },
      {
        "heading": "2. Learning progress by topic",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "TOPIC / SKILL",
              "WORK COMPLETED",
              "EVIDENCE OF PROGRESS",
              "NEXT STEP"
            ],
            "rows": [
              [
                "________________",
                "________________",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________________",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________________",
                "________________________",
                "________________"
              ],
              [
                "________________",
                "________________",
                "________________________",
                "________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "3. Assessment record",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "ASSESSMENT",
              "DATE",
              "RESULT",
              "INTERPRETATION / NOTES"
            ],
            "rows": [
              [
                "Baseline",
                "________",
                "________",
                "____________________________"
              ],
              [
                "Formative / topic check",
                "________",
                "________",
                "____________________________"
              ],
              [
                "Timed / exam-style task",
                "________",
                "________",
                "____________________________"
              ],
              [
                "Monthly review",
                "________",
                "________",
                "____________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "4. Learner habits and participation",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "AREA",
              "OBSERVED EVIDENCE / COMMENTS"
            ],
            "rows": [
              [
                "Attendance and punctuality",
                "____________________________________________________________"
              ],
              [
                "Homework and independent practice",
                "____________________________________________________________"
              ],
              [
                "Participation and confidence",
                "____________________________________________________________"
              ],
              [
                "Organization and preparation",
                "____________________________________________________________"
              ],
              [
                "Help-seeking and response to feedback",
                "____________________________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "5. Strengths and areas requiring attention",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "STRENGTHS DEMONSTRATED",
              "PRIORITY AREAS TO IMPROVE"
            ],
            "rows": [
              [
                "1. __________________________________",
                "1. __________________________________"
              ],
              [
                "2. __________________________________",
                "2. __________________________________"
              ],
              [
                "3. __________________________________",
                "3. __________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "6. Plan for the next month",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PRIORITY GOAL",
              "TUTOR ACTION",
              "LEARNER PRACTICE",
              "TARGET DATE"
            ],
            "rows": [
              [
                "________________",
                "________________________",
                "________________________",
                "________"
              ],
              [
                "________________",
                "________________________",
                "________________________",
                "________"
              ],
              [
                "________________",
                "________________________",
                "________________________",
                "________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "7. Parent feedback / support requested",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "________________________________________________________________________________"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________"
          }
        ]
      },
      {
        "heading": "8. Important interpretation note",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "This report summarizes learning evidence observed during Eagle tutoring. It is not a school report card, official examination result, clinical assessment or guarantee of future grades. Progress depends on attendance, practice, prior knowledge, teaching, and wider learning conditions."
          },
          {
            "type": "table",
            "headers": [
              "PREPARED BY",
              "REVIEWED BY",
              "DATE"
            ],
            "rows": [
              [
                "________________________",
                "________________________",
                "____________"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "tutor-session-plan-and-reflection",
    "number": "07",
    "title": "Tutor Session Plan & Reflection",
    "subtitle": "Practical single-lesson planning and post-lesson reflection sheet aligned to the 6-stage Eagle lesson cycle and differentiation.",
    "category": "Planning & Session Tools",
    "badge": "Fillable DOCX · v3.0",
    "audience": "Active & Practicum Tutors",
    "readTime": "Template · 7 Sections",
    "docxUrl": "/resources/docs/07_Tutor_Session_Plan_and_Reflection_v3.docx",
    "withheldNote": "All lesson planning and post-lesson reflection sections (A–G) are published in full for tutor use and coaching reviews.",
    "sections": [
      {
        "heading": "A. Lesson details",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "FIELD",
              "TUTOR ENTRY"
            ],
            "rows": [
              [
                "Tutor / learner",
                "_______________________________________________"
              ],
              [
                "Date / start and end time",
                "_______________________________________________"
              ],
              [
                "Curriculum / grade / subject",
                "_______________________________________________"
              ],
              [
                "Syllabus version / topic / unit",
                "_______________________________________________"
              ],
              [
                "Lesson number / programme phase",
                "_______________________________________________"
              ],
              [
                "Materials and resources",
                "_______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "B. Learning objective and success criteria",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "By the end of the lesson, the learner will be able to:"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________"
          },
          {
            "type": "p",
            "text": "I will know the objective has been met when the learner can:"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________"
          }
        ]
      },
      {
        "heading": "C. Prior knowledge and likely misconceptions",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PREREQUISITE KNOWLEDGE TO CHECK",
              "LIKELY ERRORS / MISCONCEPTIONS",
              "HOW I WILL CHECK"
            ],
            "rows": [
              [
                "____________________________",
                "____________________________",
                "____________________________"
              ],
              [
                "____________________________",
                "____________________________",
                "____________________________"
              ],
              [
                "____________________________",
                "____________________________",
                "____________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "D. Lesson sequence",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "STAGE",
              "PLANNED ACTIVITY / QUESTIONS",
              "TIME",
              "EVIDENCE OF LEARNING"
            ],
            "rows": [
              [
                "Retrieve and connect",
                "________________________________________",
                "____ min",
                "________________________"
              ],
              [
                "Diagnose",
                "________________________________________",
                "____ min",
                "________________________"
              ],
              [
                "Explain and model",
                "________________________________________",
                "____ min",
                "________________________"
              ],
              [
                "Guided practice",
                "________________________________________",
                "____ min",
                "________________________"
              ],
              [
                "Independent practice",
                "________________________________________",
                "____ min",
                "________________________"
              ],
              [
                "Exit check and close",
                "________________________________________",
                "____ min",
                "________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "E. Differentiation and learner support",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "IF THE LEARNER NEEDS MORE SUPPORT",
              "IF THE LEARNER IS READY FOR MORE CHALLENGE"
            ],
            "rows": [
              [
                "______________________________________________",
                "______________________________________________"
              ],
              [
                "______________________________________________",
                "______________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "F. Homework and retrieval plan",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PRACTICE TASK",
              "PURPOSE",
              "DUE / REVIEW DATE"
            ],
            "rows": [
              [
                "____________________________",
                "____________________________",
                "____________"
              ],
              [
                "____________________________",
                "____________________________",
                "____________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "G. Post-lesson reflection",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "REFLECTION PROMPT",
              "TUTOR NOTES"
            ],
            "rows": [
              [
                "What did the learner understand independently?",
                "____________________________________________________________"
              ],
              [
                "Which evidence shows the objective was met or not met?",
                "____________________________________________________________"
              ],
              [
                "What misconception or gap remains?",
                "____________________________________________________________"
              ],
              [
                "What should I reteach, extend or revisit?",
                "____________________________________________________________"
              ],
              [
                "What will I change in my next lesson?",
                "____________________________________________________________"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "family-and-learner-guide",
    "number": "08",
    "title": "Family & Learner Guide",
    "subtitle": "What parents and students can expect from Eagle tutoring, shared responsibilities, homework routines, safeguarding, and progress updates.",
    "category": "Family & Reporting",
    "badge": "Family Handbook · v3.0",
    "audience": "Parents, Guardians & Learners",
    "readTime": "6 min read",
    "docxUrl": "/resources/docs/08_Family_and_Learner_Guide_v3.docx",
    "withheldNote": "All 9 sections of the Family & Learner Guide are published in full to give families clear expectations before lessons begin.",
    "sections": [
      {
        "heading": "Welcome to Eagle Tutorials Services",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Our aim is to provide thoughtful, structured tutoring that helps learners understand their subjects, build confidence, develop effective study habits and make measurable progress."
          }
        ]
      },
      {
        "heading": "1. How tutoring works",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Initial conversation: confirm the learner’s goals, curriculum, grade, subjects, school coverage, availability and support needs.",
              "Baseline assessment: identify strengths, prerequisite gaps and topics requiring attention.",
              "Learning plan: agree practical goals, lesson frequency, responsibilities and review dates.",
              "Teaching and practice: deliver structured lessons, guided practice, independent work and homework.",
              "Progress review: share evidence of progress, areas to improve and next steps with the family."
            ]
          }
        ]
      },
      {
        "heading": "2. What a typical lesson includes",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "PART OF LESSON",
              "WHAT THE LEARNER CAN EXPECT"
            ],
            "rows": [
              [
                "Recall",
                "A short review of previous learning."
              ],
              [
                "Check-in",
                "Questions or a small task to identify what is understood and what needs support."
              ],
              [
                "Teaching and modelling",
                "Clear explanations, examples and demonstrations."
              ],
              [
                "Guided practice",
                "Practice with prompts, questions and feedback."
              ],
              [
                "Independent practice",
                "A task to show what the learner can do without step-by-step help."
              ],
              [
                "Close and next steps",
                "A short understanding check, homework and lesson recap."
              ]
            ]
          }
        ]
      },
      {
        "heading": "3. Roles and responsibilities",
        "level": 2,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "LEARNER",
              "PARENT / GUARDIAN",
              "TUTOR AND EAGLE"
            ],
            "rows": [
              [
                "Attend on time; bring materials; attempt tasks; ask questions; complete agreed practice; communicate when something is unclear.",
                "Support a consistent study routine; provide a suitable learning space; share relevant school information; communicate schedule changes; review agreed updates.",
                "Prepare lessons; teach accurately and respectfully; monitor understanding; set purposeful practice; record progress; communicate concerns and next steps."
              ]
            ]
          }
        ]
      },
      {
        "heading": "4. Homework and independent study",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Homework should reinforce lesson objectives and be realistic for the learner’s age, workload and other commitments.",
              "The tutor should explain the task, expected completion time and how it will be reviewed.",
              "Learners should attempt work independently first and mark questions they cannot complete.",
              "Parents can support routine and encouragement without doing the work for the learner."
            ]
          }
        ]
      },
      {
        "heading": "5. Progress updates",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Eagle uses lesson records, topic-level evidence, formative checks and periodic progress reviews. Families may receive updates covering attendance, topics completed, demonstrated strengths, areas needing attention, homework and next steps. Scores are interpreted in context and are not guarantees of examination outcomes."
          }
        ]
      },
      {
        "heading": "6. Scheduling, attendance and communication",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Confirm lesson days, times, location or online link, fees and payment terms before the programme begins.",
              "Notify Eagle as early as possible about cancellations, lateness or schedule changes.",
              "Tutors should communicate professionally through agreed channels. For minors, communication should remain visible to the parent/guardian as agreed.",
              "Repeated missed lessons or concerns about progress should be discussed with the Eagle academic coordinator."
            ]
          }
        ]
      },
      {
        "heading": "7. Learner wellbeing, privacy and safety",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Every learner has the right to respectful, safe and supportive teaching.",
              "No humiliation, threats, discrimination, intimidation or physical punishment is acceptable.",
              "Student information, assessments, photographs and contact details are confidential and shared only with authorized people for legitimate educational purposes.",
              "Recording lessons is not automatic; it requires appropriate consent and an agreed purpose.",
              "Raise any concern about safety, conduct or wellbeing with Eagle through the agreed contact channel."
            ]
          }
        ]
      },
      {
        "heading": "8. Questions families should feel comfortable asking",
        "level": 2,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "What is my child currently working on, and why?",
              "What evidence shows improvement?",
              "Which topics still need attention?",
              "What practice should happen between lessons?",
              "What is the plan if progress is slower than expected?"
            ]
          }
        ]
      },
      {
        "heading": "9. Important note",
        "level": 2,
        "blocks": [
          {
            "type": "p",
            "text": "Eagle tutoring supports learning but does not replace the learner’s school, official curriculum guidance or examination authority. No tutor or programme can guarantee a particular grade. The best outcomes depend on consistent teaching, attendance, learner effort, suitable practice and communication between the family and tutor."
          }
        ]
      }
    ]
  }
];
