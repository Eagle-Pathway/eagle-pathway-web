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
  category: 'Standards & Training' | 'Evaluation & Screening' | 'Templates & Reporting';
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
      'Minimum instructional, safeguarding, and lesson-cycle standards plus the 15-hour Eagle Tutor Academy syllabus.',
  },
  {
    title: 'Evaluation & Screening',
    code: '02',
    description:
      'Candidate demo rubric, weighted criteria, decision rules, and the Grade 9 Mathematics baseline diagnostic paper.',
  },
  {
    title: 'Templates & Reporting',
    code: '03',
    description:
      'Fillable Student Individual Learning Plan and Monthly Parent Progress Report templates for consistent family updates.',
  },
];

export const curriculumSequence = [
  'Unit 1: Further on Sets',
  'Unit 2: The Number System',
  'Unit 3: Solving Equations',
  'Unit 4: Solving Inequalities',
  'Unit 5: Introduction to Trigonometry',
  'Unit 6: Regular Polygons',
  'Unit 7: Congruency and Similarity',
  'Unit 8: Vectors in Two Dimensions',
  'Unit 9: Statistics and Probability',
];

export const resourcesData: ResourceDoc[] = [
  {
    "slug": "teaching-and-learning-standards",
    "number": "01",
    "title": "Teaching & Learning Standards",
    "subtitle": "Minimum instructional, safeguarding, and parent-communication standards across all Eagle tutoring grades and subjects.",
    "category": "Standards & Training",
    "badge": "Core Standard · v1.0",
    "audience": "All Eagle Tutors",
    "readTime": "8 min read",
    "docxUrl": "/resources/docs/01_Eagle_Teaching_and_Learning_Standards_v1.docx",
    "withheldNote": "Draft status placeholders and internal footer labels were updated for public release. All 11 sections (10 core teaching standards, the 60-minute lesson cycle, safeguarding requirements, and session record templates) are preserved verbatim.",
    "sections": [
      {
        "heading": "1. Purpose and scope",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "These standards define the minimum quality of tutoring delivered under Eagle. They apply to in-person, online, one-to-one, and small-group tutoring."
          }
        ]
      },
      {
        "heading": "2. Non-negotiable teaching standards",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Standard",
              "Tutor must do",
              "Evidence Eagle checks"
            ],
            "rows": [
              [
                "Curriculum alignment",
                "Use the current grade, subject, syllabus, textbook edition, and learning competencies.",
                "Lesson plan cites unit, section, competency, and textbook pages."
              ],
              [
                "Learning objective",
                "State one or two observable objectives in student-friendly language.",
                "Student can say what they are learning and demonstrate it."
              ],
              [
                "Prior knowledge",
                "Check prerequisite understanding before teaching a new concept.",
                "Short retrieval or diagnostic questions; record gaps."
              ],
              [
                "Explicit explanation",
                "Model the thinking process step by step; explain why each step is valid.",
                "Accurate worked example with clear reasoning."
              ],
              [
                "Active participation",
                "Students solve, explain, ask, discuss, and practice during the lesson.",
                "Student work and questioning record."
              ],
              [
                "Guided to independent practice",
                "Move from tutor modelling to shared practice to independent work.",
                "At least one independent task per lesson."
              ],
              [
                "Assessment for learning",
                "Check understanding during and at the end of the session.",
                "Exit ticket or short assessment recorded."
              ],
              [
                "Feedback",
                "Identify the error, explain the misconception, and give a next step.",
                "Specific feedback, not just a mark."
              ],
              [
                "Differentiation",
                "Adjust examples, pace, scaffolds, and extension based on evidence.",
                "Learning plan notes supports and stretch tasks."
              ],
              [
                "Professional conduct",
                "Be punctual, prepared, respectful, safe, and confidential.",
                "Attendance, communication, safeguarding compliance."
              ]
            ]
          }
        ]
      },
      {
        "heading": "3. Eagle lesson cycle",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Stage",
              "Suggested time (60 min)",
              "Tutor actions"
            ],
            "rows": [
              [
                "Recall",
                "5 min",
                "Ask 2–4 questions from prior learning; retrieve without notes where appropriate."
              ],
              [
                "Diagnose",
                "5–10 min",
                "Use a hinge question or short task to identify today's prerequisite gap."
              ],
              [
                "Explain and model",
                "10–15 min",
                "Teach one small concept; think aloud; use examples and representations."
              ],
              [
                "Guided practice",
                "15 min",
                "Solve together; gradually reduce prompts; ask student to explain steps."
              ],
              [
                "Independent practice",
                "10–15 min",
                "Student solves a new problem independently; tutor observes."
              ],
              [
                "Exit check",
                "5 min",
                "Use 2–3 questions; record mastery, misconception, and next action."
              ]
            ]
          },
          {
            "type": "p",
            "text": "Timing is flexible. Younger learners may need shorter activity cycles; language lessons may need more speaking/listening time. Do not force every lesson into identical timings."
          }
        ]
      },
      {
        "heading": "4. Required lesson preparation",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Check the learner's current school unit, textbook edition, prior work, and learning plan.",
              "Write a measurable objective using an action verb: solve, classify, compare, explain, interpret, construct, or justify.",
              "Prepare a worked example, guided questions, independent practice, and an exit assessment.",
              "Prepare a physical whiteboard or tested digital whiteboard and reliable writing tools for online lessons.",
              "Check that examples, language, and contexts are age-appropriate and locally understandable."
            ]
          }
        ]
      },
      {
        "heading": "5. Questioning and explanation",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Use a balance of recall, conceptual, procedural, and reasoning questions.",
              "Ask 'How do you know?', 'Why does this step work?', and 'Can you show another method?'",
              "Wait for the student to think. Do not answer your own question immediately.",
              "Use a wrong answer as evidence about a misconception, not as a reason to shame the learner.",
              "Do not read the textbook aloud as the main teaching method. The tutor must explain, model, and check understanding."
            ]
          }
        ]
      },
      {
        "heading": "6. Assessment and feedback",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "Use assessment to decide what to teach next. A score is not a diagnosis by itself. Record the skill tested, the student's response pattern, likely misconception, and next instructional action."
          },
          {
            "type": "table",
            "headers": [
              "Assessment",
              "When",
              "Purpose"
            ],
            "rows": [
              [
                "Baseline diagnostic",
                "Before or at program start",
                "Map strengths, prerequisite gaps, and starting point."
              ],
              [
                "Formative check",
                "During each lesson",
                "Adjust teaching immediately."
              ],
              [
                "Exit ticket",
                "End of each lesson",
                "Check the day's objective."
              ],
              [
                "Weekly review",
                "Weekly",
                "Check retention and cumulative understanding."
              ],
              [
                "Progress assessment",
                "Every 4 weeks or program midpoint",
                "Compare learning against the baseline using comparable, not identical, items."
              ],
              [
                "Endline assessment",
                "End of program",
                "Report progress and remaining needs."
              ]
            ]
          }
        ]
      },
      {
        "heading": "7. Student wellbeing, safeguarding, and privacy",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Treat every learner with dignity. No humiliation, threats, discriminatory language, or physical punishment.",
              "Maintain appropriate professional boundaries. Communicate with minors through approved parent/guardian-visible channels.",
              "Obtain parent/guardian consent for tutoring arrangements, data collection, and any recording. Recording is not a default requirement.",
              "Do not share student names, photos, contact details, assessments, or reports outside authorized channels.",
              "Report any safety concern promptly to the designated Eagle safeguarding contact. Do not investigate allegations yourself.",
              "Use the minimum student data necessary and restrict access to staff who need it."
            ]
          }
        ]
      },
      {
        "heading": "8. Parent communication",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Agree goals, schedule, fees, attendance expectations, and communication channels before lessons begin.",
              "Send concise factual updates. Distinguish observed evidence from opinion.",
              "Report strengths, current gaps, attendance, practice, and next steps. Avoid guaranteed-score claims.",
              "Contact the parent promptly if the learner misses sessions repeatedly, is distressed, or is not progressing."
            ]
          }
        ]
      },
      {
        "heading": "9. Quality review and corrective action",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Review result",
              "Required action"
            ],
            "rows": [
              [
                "Meets standard",
                "Continue assignment; review progress at scheduled intervals."
              ],
              [
                "Developing",
                "Provide written feedback and a coaching session; observe again within 2–4 weeks."
              ],
              [
                "Below standard",
                "Pause new assignments where appropriate; create a support plan and repeat assessment."
              ],
              [
                "Critical breach",
                "Escalate immediately under safeguarding/professional conduct procedures; suspend assignment pending review."
              ]
            ]
          }
        ]
      },
      {
        "heading": "10. Tutor lesson record — copy for every session",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Field",
              "Tutor completes"
            ],
            "rows": [
              [
                "Student / group",
                "____________________________________________"
              ],
              [
                "Date, duration, mode",
                "____________________________________________"
              ],
              [
                "Grade, subject, textbook edition / unit",
                "____________________________________________"
              ],
              [
                "Learning objective",
                "____________________________________________"
              ],
              [
                "Prior knowledge checked",
                "____________________________________________"
              ],
              [
                "What was taught / examples used",
                "____________________________________________"
              ],
              [
                "Student independent work evidence",
                "____________________________________________"
              ],
              [
                "Exit check result",
                "____________________________________________"
              ],
              [
                "Misconception / gap observed",
                "____________________________________________"
              ],
              [
                "Next lesson action / homework",
                "____________________________________________"
              ],
              [
                "Tutor name",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "11. Source and curriculum note",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "This standard is an Eagle operational framework informed by the Ethiopian Ministry of Education's mathematics teacher-development materials and the Stanford National Student Support Accelerator's tutoring quality guidance. It is not a Ministry-issued standard or an accredited qualification."
          },
          {
            "type": "p",
            "text": "Curriculum references: Ministry of Education official resources; Student Textbook, current edition. Confirm the actual school-adopted edition before use."
          },
          {
            "type": "p",
            "text": "Research/practice references: https://moe.gov.et/resources/files/290/download ; https://nssa.stanford.edu/tutoring ; https://nssa.stanford.edu/tqis/quality-standards"
          }
        ]
      }
    ]
  },
  {
    "slug": "tutor-academy-curriculum",
    "number": "02",
    "title": "Eagle Tutor Academy (15-Hour Training)",
    "subtitle": "Eight-module 15-hour foundation training workbook, completion thresholds, post-course subject practicum, and foundational reading.",
    "category": "Standards & Training",
    "badge": "15-Hour Syllabus",
    "audience": "New & Onboarding Tutors",
    "readTime": "10 min read",
    "docxUrl": "/resources/docs/02_Eagle_Tutor_Academy_15_Hour_Curriculum.docx",
    "withheldNote": "Internal facilitator preparation notes were withheld from the public tutor syllabus. All 8 curriculum modules, completion criteria (80% knowledge check, 75% micro-teach, 13.5/15h attendance), practicum steps, and reading references are preserved verbatim.",
    "sections": [
      {
        "heading": "Program purpose",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "Equip subject-knowledgeable tutors with practical skills to plan, teach, assess, and improve student learning. This foundation course is followed by a subject-specific practicum; completion alone does not automatically authorize a tutor to teach every grade or subject."
          }
        ]
      },
      {
        "heading": "Learning outcomes",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Write measurable, curriculum-aligned learning objectives.",
              "Diagnose prerequisite knowledge and interpret student errors.",
              "Deliver a structured lesson using explanation, modelling, guided practice, and independent practice.",
              "Use retrieval practice, spaced review, and actionable feedback.",
              "Create a short formative assessment and use results to adapt instruction.",
              "Teach safely and professionally in-person and online."
            ]
          }
        ]
      },
      {
        "heading": "Course schedule",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Module",
              "Time",
              "Core content",
              "Practical output"
            ],
            "rows": [
              [
                "1. What teaching is",
                "2 h",
                "Learning vs coverage; learning objectives; student-centred teaching; tutor role.",
                "Rewrite 3 vague goals as measurable objectives."
              ],
              [
                "2. Understanding learners",
                "2 h",
                "Prerequisite skills; diagnostic questions; misconceptions; language and confidence needs.",
                "Create a 10-minute diagnostic for one topic."
              ],
              [
                "3. Lesson planning",
                "2 h",
                "Lesson sequence; modelling; worked examples; guided and independent practice.",
                "Submit a 60-minute lesson plan."
              ],
              [
                "4. Explanation and questioning",
                "2 h",
                "Think-alouds; examples/counterexamples; wait time; probing questions; checking understanding.",
                "Deliver a 10-minute micro-teach."
              ],
              [
                "5. Assessment and feedback",
                "2 h",
                "Baseline, formative, exit ticket, progress checks; feedback that moves learning forward.",
                "Create an exit ticket and feedback sample."
              ],
              [
                "6. Learning science",
                "2 h",
                "Retrieval practice; spacing; interleaving; worked examples; metacognition.",
                "Design a 2-week retrieval and review plan."
              ],
              [
                "7. Delivery and tools",
                "1.5 h",
                "Whiteboard practice; online board; visuals; accessibility; engagement.",
                "Record a 5-minute board-based explanation."
              ],
              [
                "8. Professionalism and safeguarding",
                "1.5 h",
                "Boundaries; child safety; confidentiality; parent communication; attendance.",
                "Complete case scenarios and sign code of conduct."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Module delivery guide",
        "level": 1,
        "blocks": []
      },
      {
        "heading": "1. What teaching is",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Contrast 'covering content' with evidence that students learned.",
              "Show one poor explanation and one clear explanation of the same concept.",
              "Participants write objectives with observable verbs."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: objective states what a learner will do and how success will be recognized."
          }
        ]
      },
      {
        "heading": "2. Understanding learners",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Model a short prerequisite diagnostic.",
              "Sort sample student errors into likely misconception categories.",
              "Discuss how language, confidence, and prior schooling affect performance."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: tutor identifies the prerequisite skill, not just the wrong answer."
          }
        ]
      },
      {
        "heading": "3. Lesson planning",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Demonstrate the Eagle lesson cycle.",
              "Model one worked example and one gradual-release sequence.",
              "Participants prepare a lesson plan and peer-review it."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: plan includes objective, prior knowledge, modelling, student practice, and exit check."
          }
        ]
      },
      {
        "heading": "4. Explanation and questioning",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Teach think-alouds and step-by-step explanations.",
              "Practice open, probing, and hinge questions.",
              "Run 10-minute micro-teaches with peer feedback."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: explanation is accurate, coherent, and includes student thinking."
          }
        ]
      },
      {
        "heading": "5. Assessment and feedback",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Distinguish diagnostic, formative, and summative assessment.",
              "Practice writing plausible distractors based on misconceptions.",
              "Give feedback that names the error and next action."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: assessment aligns to objective and results inform next lesson."
          }
        ]
      },
      {
        "heading": "6. Learning science",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Practice retrieval without notes.",
              "Plan spaced review over 2 weeks.",
              "Discuss interleaving and metacognitive reflection."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: review schedule revisits learning after delays and mixes related skills appropriately."
          }
        ]
      },
      {
        "heading": "7. Delivery and tools",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Practice legible board layout and mathematical notation.",
              "Test online whiteboard writing, screen share, and backup plan.",
              "Discuss accessibility and low-bandwidth alternatives."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: tutor can write clearly and keep student visible/active."
          }
        ]
      },
      {
        "heading": "8. Professionalism and safeguarding",
        "level": 2,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Discuss boundaries, confidentiality, parent contact, and recording consent.",
              "Work through scenarios: late tutor, distressed learner, suspected harm, parent complaint.",
              "Sign Eagle tutor code of conduct."
            ]
          },
          {
            "type": "callout",
            "text": "Evidence of completion  Check: tutor knows escalation route and protects student information."
          }
        ]
      },
      {
        "heading": "Assessment and completion",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Component",
              "Evidence",
              "Pass requirement"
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
                "All submitted; facilitator marks satisfactory or requires revision."
              ],
              [
                "Knowledge check",
                "20-question quiz",
                "At least 80%."
              ],
              [
                "Micro-teach",
                "10-minute lesson segment",
                "At least 75% on Eagle demo rubric; no critical subject/safeguarding failure."
              ],
              [
                "Professional conduct",
                "Signed code and case scenarios",
                "All safeguarding-critical scenarios handled correctly."
              ]
            ]
          },
          {
            "type": "p",
            "text": "A tutor who does not pass receives written feedback, a targeted practice task, and one reassessment opportunity. The academy records completion status, not just attendance."
          }
        ]
      },
      {
        "heading": "Post-course subject practicum",
        "level": 1,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Select the exact grade, subject, curriculum edition, unit, and learning competency.",
              "Complete a subject knowledge test.",
              "Prepare two lesson plans and a diagnostic/exit assessment.",
              "Teach one observed lesson to a learner or peer group.",
              "Receive coaching and teach a second observed lesson.",
              "Approve only for the grade/subject range demonstrated."
            ]
          }
        ]
      },
      {
        "heading": "Tutor reflection — complete after training",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Prompt",
              "Tutor response"
            ],
            "rows": [
              [
                "One teaching habit I will change",
                "________________________________________________________"
              ],
              [
                "One questioning technique I will use",
                "________________________________________________________"
              ],
              [
                "How I will check independent understanding",
                "________________________________________________________"
              ],
              [
                "How I will protect student privacy and safety",
                "________________________________________________________"
              ],
              [
                "My next practice goal",
                "________________________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Suggested foundational reading",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "Stanford National Student Support Accelerator — Tutor Training Toolkit: https://nssa.stanford.edu/tutoring",
              "Stanford NSSA — Providing Preservice Training for Tutors: https://nssa.stanford.edu/toolkit-tutoring-programs/section-3/3-2",
              "Ethiopian Ministry of Education — Part I: Teaching Mathematics: https://moe.gov.et/resources/files/290/download",
              "EEF — Metacognition and Self-Regulated Learning: https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition"
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "tutor-assessment-rubric",
    "number": "03",
    "title": "Tutor Assessment & Demo Evaluation",
    "subtitle": "How teaching candidates are evaluated across the 9-criterion weighted rubric, rating scale, decision rules, and demo brief.",
    "category": "Evaluation & Screening",
    "badge": "Candidate Guide",
    "audience": "Prospective & Onboarding Tutors",
    "readTime": "6 min read",
    "docxUrl": "/resources/docs/03_Eagle_Tutor_Assessment_and_Demo_Rubric.docx",
    "withheldNote": "Internal recruitment intake forms, evaluator-only score sheets, observation worksheets, final decision sign-off forms, and the internal pilot threshold box are withheld from public access.",
    "sections": [
      {
        "heading": "B. Assessment sequence",
        "level": 1,
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Verify identity, qualifications/experience, subject and grade claims, references where relevant, and safeguarding suitability.",
              "Administer a subject knowledge test appropriate to the grade/subject.",
              "Ask candidate to submit a lesson plan before the demo.",
              "Observe a 20–30 minute demo (or 45–60 minutes for a full observed lesson). Give the same instructions and preparation conditions to comparable candidates.",
              "Ask the candidate to respond to one sample student misconception and design an exit check.",
              "Score independently, discuss evidence, and record a decision with conditions."
            ]
          }
        ]
      },
      {
        "heading": "C. Weighted scoring rubric",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Criterion",
              "Weight",
              "Evidence to look for"
            ],
            "rows": [
              [
                "1. Subject accuracy and depth",
                "20",
                "Accurate concepts, notation, procedures, examples, and correction of errors."
              ],
              [
                "2. Learning objective and curriculum alignment",
                "10",
                "Objective is observable; topic, grade, textbook edition, and competency are aligned."
              ],
              [
                "3. Explanation and modelling",
                "15",
                "Clear sequence; explains why; models thinking; uses suitable examples/representations."
              ],
              [
                "4. Questioning and student engagement",
                "10",
                "Questions reveal thinking; appropriate wait time; learner actively participates."
              ],
              [
                "5. Guided and independent practice",
                "10",
                "Gradual release; suitable task difficulty; student solves independently."
              ],
              [
                "6. Assessment and feedback",
                "15",
                "Checks understanding; diagnoses errors; feedback gives a useful next step."
              ],
              [
                "7. Lesson structure and pacing",
                "10",
                "Prepared, coherent, purposeful transitions, and appropriate pace."
              ],
              [
                "8. Communication and professional conduct",
                "5",
                "Respectful, clear language; punctuality; professional boundaries."
              ],
              [
                "9. Teaching tools and accessibility",
                "5",
                "Legible board/digital board; clear writing; workable online/in-person setup."
              ]
            ]
          }
        ]
      },
      {
        "heading": "D. Rating scale",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Rating",
              "Meaning",
              "Scoring guide"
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
                "Inconsistent; significant improvement needed.",
                "50–74% of criterion weight"
              ],
              [
                "1 — Below standard",
                "Weak or inaccurate; does not meet requirement.",
                "0–49% of criterion weight"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Scoring method: for each criterion, assign a rating from 1–4. Multiply the criterion weight by rating ÷ 4. Add all weighted points for a score out of 100."
          }
        ]
      },
      {
        "heading": "E. Decision rules",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Outcome",
              "Rule",
              "Next step"
            ],
            "rows": [
              [
                "Approved",
                "80–100, subject knowledge pass, no critical failure.",
                "Approve only for the assessed subject/grade range; set coaching goal."
              ],
              [
                "Conditionally approved",
                "70–79, no critical failure.",
                "Targeted training and second demo within agreed period; no independent assignment until cleared."
              ],
              [
                "Not yet approved",
                "Below 70 or subject knowledge below threshold.",
                "Provide feedback and allow reapplication after development."
              ],
              [
                "Critical fail",
                "Serious subject misinformation, unsafe conduct, humiliating treatment, falsified credentials, or safeguarding breach.",
                "Stop demo/assignment and escalate under Eagle policy."
              ]
            ]
          }
        ]
      },
      {
        "heading": "I. Standard demo brief to send candidates",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "Prepare a lesson on the assigned topic for the stated grade using the current Ethiopian curriculum and textbook edition. Teach as if the evaluator is the student. Explain concepts in your own words, model worked examples, ask questions, and include a short independent task and exit check. Do not simply read from the textbook or rely on presentation slides. Use a physical or reliable digital whiteboard when writing is important. State any assumptions and ask for clarification before the demo if the assigned unit or edition is unclear."
          }
        ]
      }
    ]
  },
  {
    "slug": "grade-9-math-diagnostic",
    "number": "04",
    "title": "Grade 9 Mathematics Diagnostic Assessment",
    "subtitle": "20-question (40-mark) baseline screening instrument aligned to Ethiopia’s current Grade 9 Mathematics curriculum.",
    "category": "Evaluation & Screening",
    "badge": "Pilot Instrument · Form A",
    "audience": "Grade 9 Math Tutors & Learners",
    "readTime": "50–60 min paper",
    "docxUrl": "/resources/docs/04_Grade_9_Mathematics_Diagnostic_Assessment.docx",
    "withheldNote": "The tutor-only Answer Key, Provisional Pilot Score Bands, and Misconception Coding tables are withheld publicly to preserve assessment integrity. Verified tutors receive the marking key directly through Eagle Academic Operations.",
    "sections": [
      {
        "heading": "Overview",
        "level": 1,
        "blocks": [
          {
            "type": "callout",
            "text": "Curriculum alignment note  This assessment is a baseline screening instrument, not an official Ministry examination. Earlier editions may order units differently. Confirm the school's actual 2023/current textbook edition and the student's taught content before administering."
          }
        ]
      },
      {
        "heading": "Administration guide",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Item",
              "Instruction"
            ],
            "rows": [
              [
                "Purpose",
                "Identify prerequisite strengths and gaps before a Grade 9 mathematics tutoring program."
              ],
              [
                "Time",
                "50–60 minutes."
              ],
              [
                "Total",
                "40 marks."
              ],
              [
                "Materials",
                "Pen, paper, ruler; no calculator for this baseline unless the student's school accommodations require one."
              ],
              [
                "Conditions",
                "Quiet setting; no textbook, notes, or tutor help. Read directions aloud only if needed; do not explain mathematical content."
              ],
              [
                "Scoring",
                "Use the answer guide. Record item-level errors, not just total score."
              ],
              [
                "Interpretation",
                "Use alongside student interview, schoolwork, and teacher/parent context. Do not use as a high-stakes placement or grading decision."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Student details",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Field",
              "Response"
            ],
            "rows": [
              [
                "Student name / ID",
                "________________________________________"
              ],
              [
                "School / section",
                "________________________________________"
              ],
              [
                "Date / language used",
                "________________________________________"
              ],
              [
                "Current textbook edition / unit reached",
                "________________________________________"
              ],
              [
                "Assessment administered by",
                "________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Instructions to student",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "Answer every question. Show your working where requested. If you are unsure, try what you can. This assessment helps your tutor understand what you already know and what needs more practice. It is not a school examination."
          }
        ]
      },
      {
        "heading": "Part A — Number sense and operations (10 marks)",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "1. Calculate: −7 + 12. (1 mark)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "2. Calculate: 3/4 − 1/2. Give your answer in simplest form. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "3. Evaluate: 2³ × 2². (1 mark)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "4. Write 0.375 as a fraction in simplest form. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "5. Arrange in ascending order: −2, 0.5, −1/4, 0. (2 marks)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "6. A shop reduces a 240 birr item by 15%. What is the discount amount? (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          }
        ]
      },
      {
        "heading": "Part B — Algebraic thinking and equations (14 marks)",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "7. Simplify: 4x + 3 − 2x + 5. (2 marks)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "8. Expand: 3(2x − 4). (2 marks)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "9. Solve: 5x − 7 = 18. Show your steps. (3 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "10. Solve: 2(x + 3) = 14. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "11. A number increased by 9 is 23. Form an equation and find the number. (2 marks)"
          },
          {
            "type": "p",
            "text": "Equation / answer: ____________________"
          },
          {
            "type": "p",
            "text": "12. Check whether x = 4 is a solution of 3x + 2 = 14. Show the check. (3 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          }
        ]
      },
      {
        "heading": "Part C — Geometry, measurement, and reasoning (8 marks)",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "13. Find the perimeter of a rectangle with length 9 cm and width 4 cm. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "14. A triangle has angles 50° and 60°. Find the third angle. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "15. Find the area of a triangle with base 10 cm and perpendicular height 6 cm. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "16. A right-angled triangle has perpendicular sides 6 cm and 8 cm. Find the hypotenuse. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          }
        ]
      },
      {
        "heading": "Part D — Data interpretation and mathematical communication (8 marks)",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "The number of books read by five students in one month is: 2, 3, 3, 4, 8."
          },
          {
            "type": "p",
            "text": "17. Find the mean. (2 marks)"
          },
          {
            "type": "p",
            "text": "Working / answer: ____________________"
          },
          {
            "type": "p",
            "text": "18. Find the median. (2 marks)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "19. Find the mode. (1 mark)"
          },
          {
            "type": "p",
            "text": "Answer: ____________________"
          },
          {
            "type": "p",
            "text": "20. Explain why the mean is greater than the median in this data set. (3 marks)"
          },
          {
            "type": "p",
            "text": "Explanation: ____________________"
          }
        ]
      },
      {
        "heading": "Important next step: current Unit 3 readiness",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "This baseline is deliberately broad and is not a full assessment of every Grade 9 Unit 3 competency. After checking the student's current textbook and taught content, administer a separate short Unit 3 Solving Equations check covering the exact sections the student has studied (for example, linear equations, equations with brackets/fractions, or other forms included in that edition). Do not assess untaught content as if it were a prerequisite failure."
          }
        ]
      },
      {
        "heading": "Student reflection",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Prompt",
              "Student response"
            ],
            "rows": [
              [
                "Which question felt easiest? Why?",
                "____________________________________________"
              ],
              [
                "Which question felt hardest? Why?",
                "____________________________________________"
              ],
              [
                "When you get stuck in mathematics, what do you usually do?",
                "____________________________________________"
              ],
              [
                "What would you most like to improve?",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "Curriculum references",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "Ethiopian Ministry of Education, Grade 9 Mathematics Student Textbook (current edition); Ministry of Education, Part I—Teaching Mathematics, which lists the revised Grade 9 sequence as Unit 1 Further on Sets, Unit 2 The Number System, Unit 3 Solving Equations."
          },
          {
            "type": "p",
            "text": "Official Ministry teacher-development resource: https://moe.gov.et/resources/files/290/download"
          },
          {
            "type": "p",
            "text": "Grade 9 Mathematics textbook source: https://www.cerboed.gov.et/sites/default/files/Resources/Grade%209%20Mathematics_0.pdf"
          }
        ]
      }
    ]
  },
  {
    "slug": "student-individual-learning-plan",
    "number": "05",
    "title": "Student Individual Learning Plan",
    "subtitle": "Structured student planning template translating baseline diagnostic evidence into measurable weekly goals and 4-week reviews.",
    "category": "Templates & Reporting",
    "badge": "Fillable DOCX Template",
    "audience": "Active Tutors & Parents",
    "readTime": "Template · 8 Sections",
    "docxUrl": "/resources/docs/05_Eagle_Student_Individual_Learning_Plan_Template.docx",
    "withheldNote": "Internal coordinator verification checklist (Section I) is withheld from the public template; student & parent planning sections A–H are preserved verbatim.",
    "sections": [
      {
        "heading": "A. Student and program details",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Field",
              "Complete"
            ],
            "rows": [
              [
                "Student full name / ID",
                "____________________________________________"
              ],
              [
                "Parent / guardian contact",
                "____________________________________________"
              ],
              [
                "School / grade / section",
                "____________________________________________"
              ],
              [
                "Subject / current unit",
                "____________________________________________"
              ],
              [
                "Textbook edition / language",
                "____________________________________________"
              ],
              [
                "Tutor / program coordinator",
                "____________________________________________"
              ],
              [
                "Program start / review / end dates",
                "____________________________________________"
              ],
              [
                "Session frequency / duration / mode",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "B. Student voice and context",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Prompt",
              "Notes"
            ],
            "rows": [
              [
                "What does the student feel confident about?",
                "____________________________________________"
              ],
              [
                "What does the student find difficult?",
                "____________________________________________"
              ],
              [
                "Student's own learning goal",
                "____________________________________________"
              ],
              [
                "Relevant language/accessibility needs (only what is necessary)",
                "____________________________________________"
              ],
              [
                "Parent's main goal / concern",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "C. Baseline summary",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Skill / competency",
              "Evidence / score",
              "Current status",
              "Priority"
            ],
            "rows": [
              [
                "Number operations",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ],
              [
                "Fractions / decimals / percentages",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ],
              [
                "Algebraic expressions",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ],
              [
                "Solving equations",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ],
              [
                "Geometry / measurement",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ],
              [
                "Data interpretation",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ],
              [
                "Mathematical explanation",
                "________________",
                "Secure / Developing / Needs support",
                "High / Med / Low"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Baseline assessment used: __________________________  Date: __________  Assessor: __________________"
          }
        ]
      },
      {
        "heading": "D. Priority learning goals",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Goal (observable)",
              "Starting evidence",
              "Success criteria",
              "Target review date"
            ],
            "rows": [
              [
                "1. __________________________",
                "________________",
                "________________",
                "____________"
              ],
              [
                "2. __________________________",
                "________________",
                "________________",
                "____________"
              ],
              [
                "3. __________________________",
                "________________",
                "________________",
                "____________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "E. Planned teaching and practice",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Priority skill",
              "Tutor strategy / model",
              "Student practice",
              "Frequency / materials"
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
        "heading": "F. Weekly monitoring",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Week / date",
              "Objective taught",
              "Exit check result",
              "Homework / practice",
              "Next action"
            ],
            "rows": [
              [
                "1",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "2",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "3",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "4",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "5",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "6",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "7",
                "____________",
                "____________",
                "____________",
                "____________"
              ],
              [
                "8",
                "____________",
                "____________",
                "____________",
                "____________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "G. Four-week progress review",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Review area",
              "Evidence / notes"
            ],
            "rows": [
              [
                "Assessment result compared with baseline",
                "____________________________________________"
              ],
              [
                "Skills now secure",
                "____________________________________________"
              ],
              [
                "Skills still developing",
                "____________________________________________"
              ],
              [
                "Attendance and engagement",
                "____________________________________________"
              ],
              [
                "Student reflection",
                "____________________________________________"
              ],
              [
                "Parent feedback",
                "____________________________________________"
              ],
              [
                "Changes to learning plan",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "H. Agreement and communication",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "The plan is a working document. Goals and strategies may change as new evidence emerges. The plan does not guarantee a particular examination score."
          },
          {
            "type": "table",
            "headers": [
              "Role",
              "Name / signature / date"
            ],
            "rows": [
              [
                "Student (age-appropriate acknowledgement)",
                "____________________________________________"
              ],
              [
                "Parent / guardian",
                "____________________________________________"
              ],
              [
                "Tutor",
                "____________________________________________"
              ],
              [
                "Eagle coordinator",
                "____________________________________________"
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
    "title": "Parent Monthly Progress Report",
    "subtitle": "Evidence-based monthly family update template covering learning milestones, assessment snapshots, attendance, and next-month actions.",
    "category": "Templates & Reporting",
    "badge": "Fillable DOCX Template",
    "audience": "Tutors & Families",
    "readTime": "Template · 10 Sections",
    "docxUrl": "/resources/docs/06_Eagle_Parent_Monthly_Progress_Report_Template.docx",
    "withheldNote": "Draft header/footer labels were updated for public release; all parent reporting sections (1–10) are preserved verbatim.",
    "sections": [
      {
        "heading": "Student details",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Field",
              "Complete"
            ],
            "rows": [
              [
                "Student name",
                "____________________________________________"
              ],
              [
                "Grade / school",
                "____________________________________________"
              ],
              [
                "Subject / program",
                "____________________________________________"
              ],
              [
                "Tutor",
                "____________________________________________"
              ],
              [
                "Reporting period",
                "____________________________________________"
              ],
              [
                "Sessions scheduled / attended",
                "________ / ________"
              ],
              [
                "Learning objectives covered",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "1. Overall summary",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "During this reporting period, the student worked on: ________________________________________________"
          },
          {
            "type": "p",
            "text": "Overall progress status (select one):  ☐ On track   ☐ Progressing with support   ☐ Needs additional support   ☐ Insufficient evidence yet"
          },
          {
            "type": "p",
            "text": "Tutor's short summary (use specific examples):"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________________"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________________"
          }
        ]
      },
      {
        "heading": "2. Learning progress",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Skill / topic",
              "What the student can now do",
              "Evidence (work / quiz / task)",
              "Next step"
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
        "heading": "3. Assessment snapshot",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Assessment",
              "Date",
              "Score / result",
              "Notes and interpretation"
            ],
            "rows": [
              [
                "Baseline",
                "________",
                "________",
                "________________________"
              ],
              [
                "Weekly / formative",
                "________",
                "________",
                "________________________"
              ],
              [
                "Monthly progress",
                "________",
                "________",
                "________________________"
              ]
            ]
          },
          {
            "type": "p",
            "text": "If scores are compared, use comparable assessments and state what was assessed. Do not compare percentages from tests of substantially different difficulty as if they were directly equivalent."
          }
        ]
      },
      {
        "heading": "4. Strengths observed",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "________________________________________________________________________________",
              "________________________________________________________________________________",
              "________________________________________________________________________________"
            ]
          }
        ]
      },
      {
        "heading": "5. Areas needing further support",
        "level": 1,
        "blocks": [
          {
            "type": "ul",
            "items": [
              "________________________________________________________________________________",
              "________________________________________________________________________________",
              "________________________________________________________________________________"
            ]
          }
        ]
      },
      {
        "heading": "6. Attendance, engagement, and practice",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Area",
              "Report"
            ],
            "rows": [
              [
                "Attendance / punctuality",
                "____________________________________________"
              ],
              [
                "Participation and confidence",
                "____________________________________________"
              ],
              [
                "Homework / independent practice",
                "____________________________________________"
              ],
              [
                "Learning habits observed",
                "____________________________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "7. Plan for next month",
        "level": 1,
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Priority goal",
              "Planned tutor action",
              "Suggested home practice"
            ],
            "rows": [
              [
                "________________",
                "________________________",
                "________________________"
              ],
              [
                "________________",
                "________________________",
                "________________________"
              ],
              [
                "________________",
                "________________________",
                "________________________"
              ]
            ]
          }
        ]
      },
      {
        "heading": "8. Parent/guardian feedback",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "What changes have you noticed at home or school? What would you like us to focus on next?"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________________"
          },
          {
            "type": "p",
            "text": "________________________________________________________________________________________"
          }
        ]
      },
      {
        "heading": "9. Tutor recommendation",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "☐ Continue current plan   ☐ Increase practice   ☐ Revisit prerequisite skills   ☐ Adjust session frequency   ☐ Arrange a review meeting"
          },
          {
            "type": "p",
            "text": "Reason / recommendation: __________________________________________________________________"
          }
        ]
      },
      {
        "heading": "10. Important note",
        "level": 1,
        "blocks": [
          {
            "type": "p",
            "text": "This report summarizes learning evidence observed during Eagle tutoring. It is not a school report card, official examination result, or guarantee of future grades. Student progress depends on multiple factors, including attendance, practice, prior knowledge, and learning conditions."
          },
          {
            "type": "p",
            "text": "Prepared by: ______________________________  Date: ______________  Eagle contact: __________________"
          }
        ]
      }
    ]
  }
];
