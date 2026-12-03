// ============================================================================
// Web Dev I — Lab Assignment 4: Prompt Quizzer (Console Quiz Game)
// Runs entirely in the browser developer console using prompt() and alert().
// ============================================================================

// 1. Quiz questions array containing question and answer objects
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "Mars"
  },
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language"
  },
  {
    question: "Which language is used to add interactivity to web pages?",
    answer: "JavaScript"
  },
  {
    question: "What CSS layout model is best for two-dimensional rows and columns?",
    answer: "CSS Grid"
  },
  {
    question: "What is 15 + 27?",
    answer: "42"
  },
  {
    question: "Which JavaScript method removes whitespace from both ends of a string?",
    answer: "trim"
  }
];

// 2. Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score counter

  alert(
    "Welcome to Prompt Quizzer!\n" +
    `You will be asked ${quizQuestions.length} questions.\n` +
    "Type your answer and press OK."
  );

  // 3. Loop through each question using a for loop
  for (let i = 0; i < quizQuestions.length; i++) {
    const currentItem = quizQuestions[i];

    // 4. Prompt the user for input
    const userAnswer = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${currentItem.question}`
    );

    // Handle Cancel button gracefully
    if (userAnswer === null) {
      alert(`Skipped! The correct answer is: ${currentItem.answer}`);
      continue;
    }

    // 5. Normalize both user input and expected answer using toLowerCase() and trim()
    const normalizedInput = userAnswer.toLowerCase().trim();
    const normalizedAnswer = currentItem.answer.toLowerCase().trim();

    // 6. Check answer and provide immediate feedback
    if (normalizedInput === normalizedAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${currentItem.answer}`);
    }
  }

  // 7. Score-based feedback summary
  let feedback = "Keep practicing — you'll master it soon!";
  if (score === quizQuestions.length) {
    feedback = "Perfect score! Outstanding job!";
  } else if (score >= Math.ceil(quizQuestions.length * 0.7)) {
    feedback = "Great work! You know your fundamentals well.";
  } else if (score >= Math.ceil(quizQuestions.length * 0.4)) {
    feedback = "Nice effort! Review the missed questions and try again.";
  }

  // 8. Display final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.\n${feedback}`);
}

// Start the quiz immediately when executed in the browser console
runQuiz();
