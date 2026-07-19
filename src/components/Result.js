function Result(props) {
  let score = 0;

  props.questions.forEach((question, index) => {
    if (props.answers[index] === question.correctAnswer) {
      score = score + 1;
    }
  });

  return (
    <div className="result-page">
      <h1>Quiz Bitdi</h1>

      <div className="result-box">
        <h2>
          {props.questions.length} sualdan {score} düzgün cavab
          verdiniz.
        </h2>

        <button onClick={props.restartQuiz}>
          Yenidən Başla
        </button>
      </div>
    </div>
  );
}

export default Result;