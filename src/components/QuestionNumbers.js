function QuestionNumbers(props) {
  return (
    <div className="question-numbers">
      <div className="number-header">
        <span>
          Sual {props.questionIndex + 1}/{props.questions.length}
        </span>

        <span>Kömək?</span>
      </div>

      <div className="numbers">
        {props.questions.map((question, index) => {
          let buttonClass = "number";

          if (props.answers[index]) {
            buttonClass = "number answered";
          }

          if (
            props.questionIndex === index &&
            !props.answers[index]
          ) {
            buttonClass = "number current";
          }

          return (
            <button
              key={question.id}
              className={buttonClass}
              onClick={() => props.openQuestion(index)}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionNumbers;