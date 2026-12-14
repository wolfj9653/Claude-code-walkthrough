// ============================================================
// YOUR QUIZ — edit this file to make it yours!
// ============================================================
//
// This is the only file you need to change.
// Ask Claude to help you add questions, update the answers,
// and write results messages that fit your personality.
//
// HOW IT WORKS:
//   - Add as many questions as you like to the array below
//   - Each question has 4 options and one correct answer
//   - "correct" is the index of the right answer (0, 1, 2, or 3)
//   - The results messages show based on how well the quiz-taker scores
// ============================================================

const quizConfig = {

  // Your name — shown on the intro screen
  name: "Wolf",

  // The tagline shown under your name on the intro screen
  intro: "Think you know me? There's only one way to find out.",

  // Messages shown on the results screen based on score
  results: {
    high: "You really know me! We must be close. 🎉",   // 80% or above
    mid:  "Not bad — but there's definitely more to learn about me.",  // 50–79%
    low:  "Looks like we need to hang out more. Come find me!",        // below 50%
  },

  // Your questions — replace these two examples with your own!
  questions: [
    {
      question: "What is my favourite food?",
      options: ["Pizza", "Ramen", "Tacos", "Burgers"],
      correct: 1,  // Ramen
    },
    {
      question: "Where did I grow up?",
      options: ["Chicago", "Denver", "St. Louis", "Kansas City"],
      correct: 3,  // Kansas City
    },
    {
      question: "What is my favourite colour?",
      options: ["Blue", "Red", "Green", "Black"],
      correct: 0,  // Blue
    },
    {
      question: "What is my favourite TV show?",
      options: ["The Simpsons", "SpongeBob SquarePants", "Scooby-Doo", "Family Guy"],
      correct: 2,  // Scooby-Doo
    },
    {
      question: "What is my favourite music genre?",
      options: ["Hip-hop", "Rock", "Country", "Pop"],
      correct: 1,  // Rock
    },
    {
      question: "What is my favourite drink?",
      options: ["Coca-Cola", "Dr Pepper", "Mountain Dew", "Pepsi"],
      correct: 3,  // Pepsi
    },
    {
      question: "Am I an early bird or a night owl?",
      options: ["Night owl", "Early bird"],
      correct: 0,  // Night owl
    },
    {
      question: "What hobby do I love?",
      options: ["Playing video games", "Fishing", "Modifying cars", "Painting"],
      correct: 2,  // Cars
    },
    {
      question: "What is my nationality?",
      options: ["Irish", "German", "Italian", "Polish"],
      correct: 1,  // German
    },
    {
      question: "What is my dream car?",
      options: ["Ford Mustang", "Porsche 911", "Nissan GT-R", "Chevrolet Corvette"],
      correct: 1,  // Porsche 911
    },
  ],

};
