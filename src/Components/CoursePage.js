// src/components/CoursePage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import courses from "../data/courses";

const CoursePage = () => {
  const { courseId } = useParams();
  const course = courses.find(c => c.id === courseId);

  if (!course) return <p>Course not found!</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">{course.title}</h2>
      <ul className="list-disc pl-6 mt-2">
        {course.modules.map((mod, idx) => (
          <li key={idx}>{mod}</li>
        ))}
      </ul>
      <Link to={`/quiz/${course.id}`} className="block mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Take Quiz
      </Link>
    </div>
  );
};

export default CoursePage;
