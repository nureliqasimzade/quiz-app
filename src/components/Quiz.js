import { useState } from "react";
import quizData from "../quizData";
import Question from "./Question";
import QuestionNumbers from "./QuestionNumbers";
import Result from "./Result";

function Quiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const currentQuestion = quizData[questionIndex];

  function selectAnswer(answer) {
    const newAnswers = [...answers];

    newAnswers[questionIndex] = answer;

    setAnswers(newAnswers);
  }

  function nextQuestion() {
    if (questionIndex < quizData.length - 1) {
      setQuestionIndex(questionIndex + 1);
    }
  }

  function previousQuestion() {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
    }
  }

  function openQuestion(index) {
    setQuestionIndex(index);
  }

  function submitQuiz() {
    setFinished(true);
  }

  function restartQuiz() {
    setQuestionIndex(0);
    setAnswers([]);
    setFinished(false);
  }

  if (finished) {
    return (
      <Result
        questions={quizData}
        answers={answers}
        restartQuiz={restartQuiz}
      />
    );
  }

  return (
    <div className="page">
      <h1 className="main-title">Quiz Tətbiqi</h1>

      <div className="quiz-container">
        <div className="quiz-left">
          <h3 className="quiz-title">React Quiz</h3>

          <Question
            question={currentQuestion}
            selectedAnswer={answers[questionIndex]}
            selectAnswer={selectAnswer}
          />

          <div className="navigation-buttons">
            <button
              onClick={previousQuestion}
              disabled={questionIndex === 0}
            >
              Əvvəlki
            </button>

            {questionIndex === quizData.length - 1 ? (
              <button onClick={submitQuiz}>Bitir</button>
            ) : (
              <button onClick={nextQuestion}>Növbəti</button>
            )}
          </div>

          <div className="explanation">
            <h4>İzah</h4>
            <p>{currentQuestion.explanation}</p>
          </div>
        </div>

        <QuestionNumbers
          questions={quizData}
          questionIndex={questionIndex}
          answers={answers}
          openQuestion={openQuestion}
        />
      </div>
    </div>
  );
}

export default Quiz;