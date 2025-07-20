import React, { useState } from 'react';
import './EcoLearningHub.css'; // Ensure this file exists

const courses = [
  {
    title: 'Climate Change Basics',
    description: 'Learn the basics of climate change, its causes, and impacts.',
    lessons: [
      { 
        title: 'Introduction to Climate Change', 
        content: 'Climate change refers to significant changes in global temperatures and weather patterns over time. In recent decades, human activities, such as burning fossil fuels, have increased the concentration of greenhouse gases in the atmosphere, leading to global warming.',
        quiz: ['What is climate change?', 'List 3 causes of climate change.'],
        correctAnswers: ['Climate change refers to significant changes in global temperatures and weather patterns.', 'Burning fossil fuels, deforestation, and industrial activities.'],
      },
      { 
        title: 'Effects of Climate Change', 
        content: 'Climate change has a wide range of effects, including rising sea levels, more intense storms, and disruptions to ecosystems. These effects can lead to severe social, economic, and environmental consequences.',
        quiz: ['Name two effects of climate change.', 'What is the greenhouse effect?'],
        correctAnswers: ['Rising sea levels, more intense storms.', 'The greenhouse effect is when certain gases trap heat in the Earth\'s atmosphere.'],
      },
    ],
  },
  {
    title: 'Composting 101',
    description: 'Learn how to compost and reduce waste.',
    lessons: [
      { 
        title: 'What is Composting?', 
        content: 'Composting is the process of breaking down organic waste into nutrient-rich soil that can be used for gardening or farming. It helps reduce waste in landfills and provides valuable nutrients to plants.',
        quiz: ['What materials can be composted?', 'What are the benefits of composting?'],
        correctAnswers: ['Vegetable scraps, coffee grounds, yard waste.', 'Reduces landfill waste, creates nutrient-rich soil.'],
      },
      { 
        title: 'Setting up Your Compost', 
        content: 'Setting up a compost bin involves choosing the right materials, such as kitchen scraps, yard waste, and moisture levels to ensure effective decomposition. A balanced compost bin will break down waste more quickly and efficiently.',
        quiz: ['List the steps to start composting.', 'What is the ideal composting temperature?'],
        correctAnswers: ['Choose a location, gather materials, maintain balance.', 'Between 130-160°F (54-71°C).'],
      },
    ],
  },
  {
    title: 'Water Conservation',
    description: 'Learn methods to conserve water and reduce usage.',
    lessons: [
      { 
        title: 'Why Water Conservation Matters', 
        content: 'Water is a finite resource, and conserving it is essential to ensure its availability for future generations. The growing population and climate change are putting increased pressure on global water supplies.',
        quiz: ['What is the water crisis?', 'List three water-saving methods.'],
        correctAnswers: ['The water crisis refers to the lack of access to clean water in many parts of the world.', 'Fix leaks, reduce shower time, use water-efficient appliances.'],
      },
      { 
        title: 'How to Conserve Water at Home', 
        content: 'Conserving water at home can be done in many ways, such as fixing leaks, using low-flow appliances, and reducing water usage in the garden. Every small change can make a big difference.',
        quiz: ['What are the main uses of water in households?', 'How can you reduce water wastage?'],
        correctAnswers: ['Cooking, cleaning, bathing, irrigation.', 'Fix leaks, use water-efficient fixtures.'],
      },
    ],
  },
];

const EcoLearningHub = () => {
  const [currentCourse, setCurrentCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResults, setQuizResults] = useState([]);

  const handleCourseClick = (course) => {
    setCurrentCourse(course);
    setCurrentLesson(course.lessons[0]); // Start with the first lesson
    setQuizSubmitted(false); // Reset quiz status when a new course is clicked
    setQuizResults([]);
  };

  const handleLessonClick = (lesson) => {
    setCurrentLesson(lesson);
    setQuizSubmitted(false); // Reset quiz status when a new lesson is clicked
    setQuizResults([]);
  };

  const handleQuizAnswerChange = (e, questionIndex) => {
    setQuizAnswers({
      ...quizAnswers,
      [questionIndex]: e.target.value,
    });
  };

  const handleQuizSubmit = () => {
    const results = currentLesson.quiz.map((question, index) => {
      return {
        question: question,
        userAnswer: quizAnswers[index],
        isCorrect: quizAnswers[index] === currentLesson.correctAnswers[index],
        correctAnswer: currentLesson.correctAnswers[index],
      };
    });
    setQuizResults(results);
    setQuizSubmitted(true);
  };

  return (
    <div className="eco-learning-hub">
      <h2>EcoLearning Hub</h2>
      {!currentCourse ? (
        <div className="course-list">
          {courses.map((course, index) => (
            <div key={index} className="course-item" onClick={() => handleCourseClick(course)}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="course-detail">
          <h3>{currentCourse.title}</h3>
          <div className="lesson-list">
            {currentCourse.lessons.map((lesson, index) => (
              <div key={index} className="lesson-item" onClick={() => handleLessonClick(lesson)}>
                <h4>{lesson.title}</h4>
              </div>
            ))}
          </div>

          {currentLesson && (
            <div className="lesson-detail">
              <h4>{currentLesson.title}</h4>
              <p>{currentLesson.content}</p>

              {/* Quiz */}
              {!quizSubmitted && (
                <div className="quiz-section">
                  <h5>Quiz</h5>
                  {currentLesson.quiz.map((question, index) => (
                    <div key={index} className="quiz-question">
                      <label>{question}</label>
                      <input
                        type="text"
                        onChange={(e) => handleQuizAnswerChange(e, index)}
                      />
                    </div>
                  ))}
                  <button onClick={handleQuizSubmit}>Submit Quiz</button>
                </div>
              )}

              {quizSubmitted && (
                <div className="quiz-result">
                  <h5>Quiz Results</h5>
                  {quizResults.map((result, index) => (
                    <div key={index}>
                      <p>
                        <strong>{result.question}</strong>
                        <br />
                        Your answer: <strong>{result.userAnswer}</strong>
                        <br />
                        {result.isCorrect ? (
                          <span style={{ color: 'green' }}>Correct!</span>
                        ) : (
                          <span style={{ color: 'red' }}>
                            Incorrect!<br/>  <strong style={{ color: 'green' }}>Correct answer: {result.correctAnswer}</strong>
                          </span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EcoLearningHub;
