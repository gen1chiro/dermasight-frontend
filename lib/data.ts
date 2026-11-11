import { FieldName } from "@/lib/schemas/follow-up";

export const processData = [
  {
    id: 1,
    videoSrc: "/videos/step1.webm",
    header: "Upload Image",
    description:
      "Capture or upload a clear image of your skin lesion using your smartphone or device."
  },
  {
    id: 2,
    videoSrc: "/videos/step2.webm",
    header: "Segment",
    description:
      "Our deep learning model identifies and isolates the skin lesion from the surrounding skin."
  },
  {
    id: 3,
    videoSrc: "/videos/step3.webm",
    header: "Classify",
    description:
      "The system analyzes the segmented lesion and predicts its skin condition using a trained classification model."
  },
  {
    id: 4,
    videoSrc: "/videos/step4.webm",
    header: "Present",
    description:
      "View your classification result, confidence score, and AI-generated descriptive insights about the identified skin condition."
  }
];

export const performanceData = [
  {
    id: "segmentation",
    name: "Segmentation Model",
    scores: [
      { dataset: "Training", f1: 0.940 },
      { dataset: "Validation", f1: 0.848 },
      { dataset: "Test", f1: 0.767 },
    ],
  },
  {
    id: "classification",
    name: "Classification Model",
    scores: [
      { dataset: "Training", f1: 0.993 },
      { dataset: "Validation", f1: 0.873 },
      { dataset: "Test", f1: 0.826 },
    ],
  },
];

export const featuresData = [
  {
    id: 1,
    tag: 'Instant AI Analysis',
    header: 'Real-Time Lesion Analysis',
    description: 'Upload a photo and get results in seconds. Dermasight\'s computer vision model processes your image instantly',
    imageSrc: '/images/features-1.png'
  },
  {
    id: 2,
    tag: 'Multi-Class Classification',
    header: 'Multi-Class Lesion Classification',
    description: 'Trained to recognize multiple types of skin lesions, Dermasight giving you a clearer picture of what it\'s seeing',
    imageSrc: '/images/features-2.png'
  },
  {
    id: 3,
    tag: 'Confidence Scoring',
    header: 'Confidence Scores',
    description: 'Every result comes with a confidence score, so you understand exactly how certain the model is',
    imageSrc: '/images/features-3.png'
  },
  {
    id: 4,
    tag: 'Educational Guidance',
    header: 'Validated Information',
    description: 'Each result includes plain-language explanations and lesion specific descriptive information, helping you understand your skin',
    imageSrc: '/images/features-4.png'
  }
]

export const exampleImages = [
  {
    id: 1,
    src: '/images/image-1.webp',
    label: 'Lesion example 1'
  },
  {
    id: 2,
    src: '/images/image-2.png',
    label: 'Lesion example 2'
  },
  {
    id: 3,
    src: '/images/image-3.jpg',
    label: 'Lesion example 3'
  },
  {
    id: 4,
    src: '/images/image-4.png',
    label: 'Lesion example 4'
  },
]

type FollowUpQuestion = {
  name: FieldName;
  question: string;
  options: string[];
  allowOther: boolean;
}

// Subject to change
export const followUpQuestions: FollowUpQuestion[] = [
  {
    name: "duration",
    question: "How long have you had this lesion?",
    options: [
      "Less than 1 month",
      "1 – 6 months",
      "6 – 12 months",
      "More than a year",
    ],
    allowOther: true,
  },
  {
    name: "changes",
    question: "Has it changed in size, shape, or color?",
    options: [
      "Yes, noticeably",
      "Slightly",
      "No noticeable changes",
      "Not sure"
    ],
    allowOther: true,
  },
  {
    name: "symptoms",
    question: "Does it itch, bleed, or hurt?",
    options: [
      "Yes",
      "No",
      "Sometimes"
    ],
    allowOther: true,
  },
  {
    name: "history",
    question: "Do you have a family history of skin cancer?",
    options: [
      "Yes",
      "No",
      "Not sure"
    ],
    allowOther: false,
  },
  {
    name: "sunExposure",
    question: "Has this area had frequent sun exposure?",
    options: [
      "Yes",
      "Occasionally",
      "Rarely",
      "Not sure",
    ],
    allowOther: false,
  }
];

export const overlayCorners = [
  'top-0 left-0 border-t-4 border-l-4',
  'top-0 right-0 border-t-4 border-r-4',
  'bottom-0 left-0 border-b-4 border-l-4',
  'bottom-0 right-0 border-b-4 border-r-4',
]

export const consentData = {
  title: "Research Participation Consent",
  intro:
    "Please read the following carefully before deciding to take part. You may ask the researchers about anything that is unclear.",
  sections: [
    {
      heading: "About the study",
      body: "We are 4th-year BS Computer Science students at the University of St. La Salle – Bacolod (College of Computing Studies). Our study, DermaSight, is a web app that uses deep learning to analyze skin lesion images and a Large Language Model (LLM) to generate descriptive information about the predicted condition.",
    },
    {
      heading: "Who can take part",
      body: "You must be 18 or older, willing to use DermaSight and answer a short survey, and able to give informed consent.",
    },
    {
      heading: "What you will do",
      body: "Use the DermaSight system, then complete a survey about your experience: how accurate the results seem, how useful the descriptions are, and how easy the system is to use. The survey takes about 10 to 20 minutes. We may ask a few follow-up questions to clarify your answers.",
    },
    {
      heading: "Your uploaded images",
      body: "When you use DermaSight, the images you upload are processed temporarily in memory, only to run the analysis and generate your results and descriptions. They are not saved, logged, or stored in any database or storage. Once you close the browser tab, end your session, or exit the browser, the images and related session data are automatically and permanently deleted.",
    },
    {
      heading: "Risks and benefits",
      body: "There are no known risks. The study is non-invasive and does not involve physical, psychological, financial, or legal risk. There is no direct benefit to you, but your feedback may help improve future AI-assisted skin assessment tools.",
    },
    {
      heading: "Your participation is voluntary",
      body: "You may decline to answer any question, or stop and withdraw at any time without giving a reason and without any consequence. If you withdraw before data collection is complete, your data will be returned to you or destroyed.",
    },
    {
      heading: "Confidentiality",
      body: "Your responses are anonymous. Please do not write any identifying information on the survey. Data will be analyzed statistically (using SPSS), stored securely where only the researchers can access it, and shredded after the prescribed storage period.",
    },
    {
      heading: "Costs",
      body: "There is no cost to you. The study runs from August to November 2026. No compensation is given.",
    },
    {
      heading: "Questions or concerns",
      body: "Contact the researchers using the details provided. For questions about your rights as a participant, contact the CCS Research Ethics Review Board Chairperson, Dr. Mia Quidato, at mia.sobrepena@usls.edu.ph or (034) 434 6100 loc 200.",
    },
  ],
}

export const sampleQueries = [
  {
    id: 1,
    label: "What does this mean?",
    prompt: "What does this condition mean?",
  },
  {
    id: 2,
    label: "What causes this?",
    prompt: "What causes this condition?",
  },
  {
    id: 3,
    label: "What are the typical features?",
    prompt: "What are the typical features of this condition?",
  },
  {
    id: 4,
    label: "Should I consult a dermatologist?",
    prompt: "Should I consult a dermatologist?",
  }
]
