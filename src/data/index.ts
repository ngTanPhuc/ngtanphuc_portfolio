export const projects = [
  {
    title: "SnapFlash OCR Flashcard App",
    description:
      "Led a 5-member team building a mobile flashcard app that creates cards from images using Tesseract OCR. Conducted user research and feedback analysis to validate workflows.",
    impact:
      "Reduced manual card creation time by text recognition pipeline — single snap generates editable flashcards.",
    tech: ["Kotlin", "Spring Boot", "Tesseract OCR", "Railway", "Sentry", "GitHub Actions"],
    link: "https://github.com/OSgang/snapflash",
    metrics: ["5-person team lead", "OCR pipeline"],
  },
  {
    title: "Smart Study Room with IoT & NLP",
    description:
      "Built an IoT-automated smart study room that monitors and controls electronic devices with AI-based voice recognition for natural user control.",
    impact:
      "Integrated voice control with sensor automation for a fully responsive study environment.",
    tech: ["Python", "IoT", "micro:bit", "NLP", "Threading"],
    link: "https://github.com/ngTanPhuc/Smart_Study_Room",
    metrics: ["Voice-controlled", "5-person team"],
  },
  {
    title: "GeoAI Pipeline — Rice Field Segmentation",
    description:
      "Developing a deep learning pipeline for geospatial AI — implementing, evaluating, and optimizing Mask R-CNN, Faster R-CNN, and YOLO26 on aerial rice seedling imagery.",
    impact:
      "Automated rice plant detection and counting from aerial imagery with improved accuracy via SAM 3 segmentation.",
    tech: ["Python", "PyTorch", "YOLO26", "SAM", "Hugging Face"],
    link: "#",
    metrics: ["GeoAI R&D", "Object detection"],
  },
];

export const experience = [
  {
    role: "AI / Computer Vision Intern",
    company: "GITC HCMC",
    period: "Mar 2026 — Present",
    highlights: [
      "Developing deep learning pipeline for GeoAI using PyTorch, YOLO26, SAM, and Hugging Face",
      "Implementing and optimizing Mask R-CNN and Faster R-CNN on RiceSeedling Dataset",
      "Applying SAM 3 for rice field segmentation in remote sensing imagery",
      "Fine-tuning entity extraction models for detection accuracy",
      "Packaging CV pipelines and demonstrating integrated workflow",
    ],
  },
  {
    role: "Undergraduate in Computer Science",
    company: "HCMC University of Technology (VNUHCM)",
    period: "Sept 2023 — Present",
    highlights: [
      "3rd year student specializing in ML, deep learning, and computer vision",
      "IELTS 7.0 (C1) — English proficiency",
      "Goethe Zertifikat A2 (72/100) — German",
    ],
  },
];

export const skills = [
  { name: "Python", level: 92 },
  { name: "PyTorch / TensorFlow", level: 85 },
  { name: "Computer Vision (OpenCV, YOLO)", level: 82 },
  { name: "C++ / C", level: 75 },
  { name: "Docker / Linux", level: 78 },
  { name: "Java / Kotlin", level: 70 },
  { name: "Spring Boot", level: 65 },
  { name: "SQL", level: 68 },
];