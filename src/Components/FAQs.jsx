import React, { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "What is React?",
    answer:
      "React is an open-source JavaScript library developed by Meta (Facebook) for building user interfaces, specifically for single-page applications.",
  },
  {
    id: 2,
    question: "What is a component in React?",
    answer:
      "Components are the building blocks of a React application. They are independent, reusable bits of code that serve the same purpose as JavaScript functions, but work in isolation and return HTML via JSX.",
  },
  {
    id: 3,
    question: "What is the difference between State and Props?",
    answer:
      "State is an internal data structure used to track data that changes over time within a component. Props (short for properties) are read-only configuration data passed down from a parent component to a child component.",
  },
  {
    id: 4,
    question: "Why do we need the 'key' prop when rendering lists?",
    answer:
      "Keys help React identify which items have changed, been added, or been removed. They give elements a stable identity so React can efficiently re-render the DOM.",
  },
  {
    id: 5,
    question: "What are React Hooks?",
    answer:
      "Hooks are functions that let you 'hook into' React state and lifecycle features from function components (like useState and useEffect) without writing a class component.",
  },
];

const FAQs = () => {
  const [question, setQuestion] = useState(null);
  const handleClick = (id) => {
    if (question === id) {
      setQuestion(null);
    } else {
      setQuestion(id);
    }
  };
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        FAQs
      </h2>

      <div className="space-y-4">
        {faqData.map((q) => (
          <div
            key={q.id}
            className="border border-gray-200 rounded-2xl shadow-sm bg-white overflow-hidden transition-all duration-300"
          >
            {/* Question */}
            <button
              onClick={() => handleClick(q.id)}
              className="w-full flex items-center justify-between text-left px-5 py-4 md:px-6 md:py-5 hover:bg-gray-50 transition"
            >
              <span className="text-base md:text-lg font-medium text-gray-800">
                {q.question}
              </span>

              <span className="text-2xl text-indigo-600">
                {question === q.id ? "−" : "+"}
              </span>
            </button>

            {/* Answer */}
            <div
              className={`transition-all duration-300 ease-in-out ${
                question === q.id ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              } overflow-hidden`}
            >
              <p className="px-5 pb-5 md:px-6 text-sm md:text-base text-gray-600 leading-relaxed">
                {q.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
