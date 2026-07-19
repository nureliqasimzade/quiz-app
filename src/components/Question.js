function Question(props) {
  return (
    <div>
      <div className="question-box">
        <h4>{props.question.title}</h4>
        <p>{props.question.question}</p>
      </div>

      <div className="options">
        {props.question.options.map((option) => {
          return (
            <button
              key={option}
              className={
                props.selectedAnswer === option
                  ? "option selected-option"
                  : "option"
              }
              onClick={() => props.selectAnswer(option)}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Question;