import React, { useState, useEffect } from "react";
import OpenAI from "openai";
import "./App.css";

// Import environment variables
const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

const allCategories = [
  "Science",
  "History",
  "Sports",
  "Music",
  "Movies",
  "Geography",
  "Literature",
  "Technology",
  "Food",
  "Art",
  "Astronomy",
  "Biology",
  "Physics",
  "Chemistry",
  "Math",
  "Engineering",
  "Economics",
  "Politics",
  "Philosophy",
  "Pop Culture",
];

function App() {
  const [categories, setCategories] = useState(null);
  const [questions, setQuestions] = useState({});
  const [answers, setAnswers] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedClue, setSelectedClue] = useState(null);
  const [score, setScore] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [answeredClues, setAnsweredClues] = useState({});
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Fetching data...");
    setLoading(true);
    const fetchData = async () => {
      try {
        const shuffledCategories = allCategories.sort(() => 0.5 - Math.random());
        const selected = shuffledCategories.slice(0, 5);

        const prompt = `
          Generate trivia questions and answers for the following categories:
          ${selected.join(", ")}. Provide 5 clues and answers for each category.
          Format the output as:
          {
            "CategoryName": {
              "100": { "question": "Question 1", "answer": "Answer 1" },
              ...
            }
          }
        `;

        const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });

        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
        });

        const data = JSON.parse(response.choices[0].message.content.trim());
        console.log("Fetched data:", data); 
        setCategories(Object.keys(data));
        setQuestions(data);

        const answersData = Object.fromEntries(
          Object.entries(data).map(([category, clues]) => [
            category,
            Object.fromEntries(
              Object.entries(clues).map(([value, qa]) => [value, qa.answer])
            ),
          ])
        );
        setAnswers(answersData);
        setError(null);
      } catch (error) {
        setError("Failed to load game data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const handleSelectClue = (category, clueValue) => {
    setSelectedCategory(category);
    setSelectedClue(clueValue);
    setUserAnswer("");
    setShowAnswer(false);
    setFeedback("");
  };

  const handleAnswerSubmit = () => {
    const correctAnswer = answers[selectedCategory]?.[selectedClue];
  
    if (correctAnswer) {
      if (userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase()) {
        setScore(score + parseInt(selectedClue, 10));
        setFeedback("Correct!");
      } else {
        setScore(score - parseInt(selectedClue, 10));
        setFeedback(`Incorrect. The correct answer was: ${correctAnswer}`);
      }
  
      setShowAnswer(true);
  
      // Mark the current question as answered
      setAnsweredClues((prev) => ({
        ...prev,
        [selectedCategory]: {
          ...(prev[selectedCategory] || {}),
          [selectedClue]: true,
        },
      }));
  
      // Reset selection to allow choosing another question
      setTimeout(() => {
        setSelectedCategory(null);
        setSelectedClue(null);
        setUserAnswer("");
        setShowAnswer(false);
        setFeedback("");
      }, 3000); // Optional delay for feedback visibility
    }
  };

  const renderBoard = () => {
    return categories.map((category, idx) => (
      <div key={idx} className="category">
        <h2>{category}</h2>
        <div className="clues">
          {["100", "200", "300", "400", "500"].map((clueValue) => (
            <button
              key={clueValue}
              onClick={() => handleSelectClue(category, clueValue)}
              className={`clue-button ${
                answeredClues[category]?.[clueValue] ? "disabled" : ""
              }`}
              disabled={
                !!selectedClue || !!answeredClues[category]?.[clueValue]
              }
            >
              ${clueValue}
            </button>
          ))}
        </div>
      </div>
    ));
  };

  const renderQuestion = () => {
    if (selectedCategory && selectedClue) {
      const questionText =
        questions[selectedCategory]?.[selectedClue]?.question || "Loading...";
      return (
        <div className="question-overlay">
          <h3>Category: {selectedCategory}</h3>
          <p>Clue Value: ${selectedClue}</p>
          <p>Question: {questionText}</p>
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Your answer here"
          />
          <button onClick={handleAnswerSubmit} disabled={showAnswer}>
            Submit Answer
          </button>
          {showAnswer && <p>{feedback}</p>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="App">
      <h1>Jeopardy Game</h1>
      <h2>Score: ${score}</h2>
      {loading ? (
        <p>Loading game data...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : selectedCategory && selectedClue ? (
        renderQuestion()
      ) : (
        <div className="game-board">
          {categories?.length > 0 ? renderBoard() : <p>Loading game board...</p>}
        </div>
      )}
    </div>
  );
}

export default App;
