// src/components/QuizPage.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import courses from "../data/courses";

const QuizPage = () => {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === courseId);
  const [score, setScore] = useState(null);

  if (!course) return <p>Quiz not found!</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    const selected = e.target.answer.value;
    const correct = course.quiz[0].answer;
    setScore(selected === correct ? 1 : 0);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Quiz: {course.title}</h2>
      {score === null ? (
        <form onSubmit={handleSubmit}>
          <p className="mb-2">{course.quiz[0].question}</p>
          {course.quiz[0].options.map((opt, idx) => (
            <div key={idx}>
              <label>
                <input type="radio" name="answer" value={opt} required /> {opt}
              </label>
            </div>
          ))}
          <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded" type="submit">Submit</button>
        </form>
      ) : (
        <p className="text-lg mt-4">
          {score === 1 ? "✅ Correct! Well done!" : "❌ Oops, try again!"}
        </p>
      )}
    </div>
  );
};

export default QuizPage;
