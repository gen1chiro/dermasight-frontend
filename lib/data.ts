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
      { dataset: "Training", f1: 0.9295 },
      { dataset: "Validation", f1: 0.8446 },
      { dataset: "Test", f1: 0.8544 },
    ],
  },
  {
    id: "classification",
    name: "Classification Model",
    scores: [
      { dataset: "Training", f1: 0.993 },
      { dataset: "Validation", f1: 0.8633 },
      { dataset: "Test", f1: 0.8325 },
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
  title: "MEDICAL DISCLAIMER",
  intro:
    "Please read this medical disclaimer carefully before using DermaSight.",
  sections: [
    {
      heading: "Nature of the Tool",
      body: "DermaSight is an assistive screening tool that combines computer vision and large language models to segment, classify, and describe skin lesions. It is not a medical device for diagnosis, and it is not a substitute for professional medical diagnosis, examination, or treatment by a licensed dermatologist or other qualified healthcare provider.",
    },
    {
      heading: "How Outputs Are Generated",
      body: "The system segments the lesion from the submitted image and classifies it. The language model then produces an objective, descriptive summary of the lesion according to the classification result. A minimum model confidence threshold must be met before any result is displayed. If the threshold is not met, the system will not provide a prediction or a description, and the user is advised to retake the image or consult a licensed dermatologist. DermaSight does not provide diagnoses, treatment recommendations, medication suggestions, or home remedies. Every output includes a recommendation to consult a licensed dermatologist.",
    },
    {
      heading: "Restricted Classification Scope",
      body: "Classification is limited to a predefined list of lesion classes that has been reviewed and validated by a licensed dermatologist. The system cannot identify or classify any condition outside this list. Lesions or skin conditions that fall outside the validated classes may be misclassified or assigned to the closest available class.",
    },
    {
      heading: "Safety Protocol for Suspected Malignancy",
      body: "Users whose lesion is classified as potentially malignant, are directed to seek urgent evaluation by a licensed dermatologist. Users must not delay or forgo professional consultation because of a low-risk or reassuring result. Any lesion that is changing, bleeding, growing, or otherwise concerning should be evaluated by a dermatologist regardless of the tool's output.",
    },
    {
      heading: "Clinical Validation Safeguards",
      body: "The dataset used to train and evaluate the segmentation and classification models, the list of permitted classes, and the prompt engineering of the language model are reviewed and validated by a licensed dermatologist. This validation supports appropriate content but does not guarantee the accuracy of any individual result. The system may produce false positives and false negatives.",
    },
    {
      heading: "Limitations",
      body: "Performance may be affected by image quality, lighting, skin tone, lesion location, and the limits of the training data. Predictions are based on the submitted image only. Dermasight does not consider other clinically relevant factors such as medical history, family history, symptoms, how long the lesion has been present, how it has changed over time, or findings from a physical examination, including dermoscopy and biopsy. Because the system relies solely on visual features, lesions that look visually similar may be confused with one another, including lesions that are benign and lesions that are potentially malignant. Dermasight should not be used in emergencies. In an emergency, contact local emergency services immediately.",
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
