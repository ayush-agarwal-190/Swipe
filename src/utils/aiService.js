// src/utils/aiService.js
// Mock AI service - in real implementation, integrate with OpenAI API

export const generateQuestion = async (difficulty) => {
  const questions = {
    easy: [
      "What is React and what problem does it solve?",
      "Explain the concept of virtual DOM.",
      "What are the main features of Node.js?",
      "How does JavaScript handle asynchronous operations?"
    ],
    medium: [
      "What are React hooks and why were they introduced?",
      "Explain the difference between state and props.",
      "How would you optimize the performance of a React application?",
      "What is middleware in Express.js and how is it used?"
    ],
    hard: [
      "Explain the React fiber architecture and its benefits.",
      "How would you implement server-side rendering with React?",
      "Describe microservices architecture and its challenges.",
      "How do you handle authentication and authorization in a full-stack application?"
    ]
  };

  const randomIndex = Math.floor(Math.random() * questions[difficulty].length);
  
  return {
    text: questions[difficulty][randomIndex],
    difficulty,
    duration: difficulty === 'easy' ? 20 : difficulty === 'medium' ? 60 : 120
  };
};

export const evaluateAnswer = async (question, answer) => {
  // Mock evaluation - in real implementation, use AI API
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
  
  const score = Math.floor(Math.random() * 3) + 7; // Random score between 7-9
  const feedbacks = [
    "Good understanding of the concept.",
    "Well explained with relevant examples.",
    "Could provide more specific details.",
    "Excellent answer covering all key points."
  ];
  
  const randomFeedback = feedbacks[Math.floor(Math.random() * feedbacks.length)];
  
  return {
    score,
    feedback: randomFeedback
  };
};