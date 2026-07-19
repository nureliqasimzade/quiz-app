const quizData = [
  {
    id: 1,
    title: "Sual 1",
    question: "Azərbaycanın paytaxtı hansıdır?",
    options: ["Bakı", "Gəncə", "Şəki", "Lənkəran"],
    correctAnswer: "Bakı",
    explanation: "Azərbaycanın paytaxtı Bakı şəhəridir."
  },
  {
    id: 2,
    title: "Sual 2",
    question: "React hansı proqramlaşdırma dili ilə işləyir?",
    options: ["Python", "Java", "JavaScript", "C#"],
    correctAnswer: "JavaScript",
    explanation: "React JavaScript kitabxanasıdır."
  },
  {
    id: 3,
    title: "Sual 3",
    question: "React-də state yaratmaq üçün hansı hook istifadə olunur?",
    options: ["useRef", "useEffect", "useState", "useContext"],
    correctAnswer: "useState",
    explanation: "React-də state yaratmaq üçün useState istifadə olunur."
  },
  {
    id: 4,
    title: "Sual 4",
    question: "CSS nə üçün istifadə olunur?",
    options: [
      "Məlumat bazası yaratmaq",
      "Səhifənin dizaynını vermək",
      "Server yaratmaq",
      "React layihəsi yaratmaq"
    ],
    correctAnswer: "Səhifənin dizaynını vermək",
    explanation: "CSS səhifənin görünüşünü və dizaynını dəyişir."
  },
  {
    id: 5,
    title: "Sual 5",
    question: "Array elementlərini ekranda göstərmək üçün hansı metod istifadə olunur?",
    options: ["push", "map", "filter", "find"],
    correctAnswer: "map",
    explanation: "React-də array elementlərini göstərmək üçün map metodu istifadə olunur."
  },
  {
    id: 6,
    title: "Sual 6",
    question: "Button klik olunanda hansı event işləyir?",
    options: ["onChange", "onClick", "onSubmit", "onLoad"],
    correctAnswer: "onClick",
    explanation: "Button klik olunanda onClick event-i işləyir."
  },
  {
    id: 7,
    title: "Sual 7",
    question: "JSX nədir?",
    options: [
      "CSS faylı",
      "JavaScript daxilində HTML sintaksisi",
      "Məlumat bazası",
      "Server dili"
    ],
    correctAnswer: "JavaScript daxilində HTML sintaksisi",
    explanation: "JSX JavaScript daxilində HTML-ə oxşar kod yazmağa imkan verir."
  },
  {
    id: 8,
    title: "Sual 8",
    question: "Props nə üçün istifadə olunur?",
    options: [
      "Componentlər arasında məlumat göndərmək",
      "CSS yazmaq",
      "State silmək",
      "Layihəni başlatmaq"
    ],
    correctAnswer: "Componentlər arasında məlumat göndərmək",
    explanation: "Props parent componentdən child componentə məlumat göndərir."
  },
  {
    id: 9,
    title: "Sual 9",
    question: "React layihəsini işə salmaq üçün hansı əmr yazılır?",
    options: ["npm close", "npm stop", "npm start", "npm delete"],
    correctAnswer: "npm start",
    explanation: "React layihəsini işə salmaq üçün npm start yazılır."
  },
  {
    id: 10,
    title: "Sual 10",
    question: "State hansı funksiya ilə dəyişdirilir?",
    options: [
      "Setter funksiyası",
      "console.log",
      "return",
      "import"
    ],
    correctAnswer: "Setter funksiyası",
    explanation: "State useState-in verdiyi setter funksiyası ilə dəyişdirilir."
  }
];

export default quizData;