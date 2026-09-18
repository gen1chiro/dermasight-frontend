import { FieldName } from "@/lib/schemas/follow-up";

export const processData = [
  {
    id: 1,
    header: "Upload Image",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"
  },
  {
    id: 2,
    header: "Segment",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"
  },
  {
    id: 3,
    header: "Classify",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"
  },
  {
    id: 4,
    header: "Present",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor"
  },
]

export const performanceData = [
  {
    id: 1,
  },
  {
    id: 2,
  },
  {
    id: 3,
  },
  {
    id: 4,
  },
]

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
    header: 'Validated Recommendations',
    description: 'Each result includes plain-language explanations and guidance on next steps, helping you understand your skin',
    imageSrc: '/images/features-4.png'
  }
]

export const exampleImages = [
  {
    id: 1,
    src: '/images/image-1.png',
    label: 'Lesion example 1'
  },
  {
    id: 2,
    src: '/images/image-2.png',
    label: 'Lesion example 2'
  },
  {
    id: 3,
    src: '/images/image-3.png',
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