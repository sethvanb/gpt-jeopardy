import React, { useState } from 'react';
import './App.css';

// Sample questions for Jeopardy
const categories = [
  { name: "Science", clues: [100, 200, 300, 400, 500] },
  { name: "History", clues: [100, 200, 300, 400, 500] },
  { name: "Sports", clues: [100, 200, 300, 400, 500] },
  { name: "Music", clues: [100, 200, 300, 400, 500] },
  { name: "Movies", clues: [100, 200, 300, 400, 500] },
];

const answers = {
  "Science": {
    100: "What is the atomic number of hydrogen?",
    200: "What is the chemical formula for water?",
    300: "What planet is known as the Red Planet?",
    400: "What is the powerhouse of the cell?",
    500: "What is the chemical symbol for gold?"
  },
  "History": {
    100: "Who was the first president of the United States?",
    200: "In what year did the Titanic sink?",
    300: "Who was the first emperor of China?",
    400: "What year did World War II end?",
    500: "Who wrote the Declaration of Independence?"
  },
  "Sports": {
    100: "Who holds the record for most goals in soccer?",
    200: "Which country won the first FIFA World Cup?",
    300: "How many players are on a basketball team?",
    400: "What sport is Michael Jordan known for?",
    500: "Who holds the record for most Olympic gold medals?"
  },
  "Music": {
    100: "Who is the king of pop?",
    200: "What band was Freddie Mercury the lead singer of?",
    300: "What instrument does a cellist play?",
    400: "Who composed the famous opera 'The Magic Flute'?",
    500: "What musical scale has 7 notes?"
  },
  "Movies": {
    100: "Who directed 'Jurassic Park'?",
    200: "In what movie did Brad Pitt play a character named Tyler Durden?",
    300: "What movie features a character named 'Forrest Gump'?",
    400: "What movie won the Academy Award for Best Picture in 1994?",
    500: "What year was the first Star Wars film released?"
  }
};

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedClue, setSelectedClue] = useState(null);
  const [score, setScore] = useState(0);

  const handleSelectClue = (category, clueValue) => {
    setSelectedCategory(category);
    setSelectedClue(clueValue);
  };

  const handleAnswer = (answer) => {
    // Example answer logic, could be more sophisticated
    const isCorrect = prompt(`What is your answer for the clue: "${answers[selectedCategory][selectedClue]}"`) === answer;
    if (isCorrect) {
      setScore(score + selectedClue);
    } else {
      setScore(score - selectedClue);
    }

    setSelectedCategory(null);
    setSelectedClue(null);
  };

  const renderBoard = () => {
    return categories.map((category, idx) => (
      <div key={idx} className="category">
        <h2>{category.name}</h2>
        <div className="clues">
          {category.clues.map((clueValue) => (
            <button
              key={clueValue}
              onClick={() => handleSelectClue(category.name, clueValue)}
              className="clue-button"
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
      const clueText = answers[selectedCategory][selectedClue];
      return (
        <div className="question-container">
          <h3>Category: {selectedCategory}</h3>
          <p>{clueText}</p>
          <button onClick={() => handleAnswer(clueText)}>Submit Answer</button>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="App">
      <h1>Jeopardy Game</h1>
      <h2>Score: ${score}</h2>
      <div className="game-board">
        {renderBoard()}
      </div>
      {renderQuestion()}
    </div>
  );
}

export default App;

