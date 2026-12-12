import { useAppSelector } from "../redux/store";
import { useEffect } from "react";
import {
  validateRound,
  isRoundDone,
  generateQuestion,
  getAnswer,
  getCurrentOptions,
  updateTimer,
} from "../redux/reducer/QuestionSlice";
import { useAppDispatch } from "../redux/store";
import { useNavigate } from "react-router-dom";
import {
  QuestionContainer,
  OptionAnswer,
  OptionsContainer,
  NextButton,
} from "../assets/css/main";
import Timer from "./Timer";

const Question = () => {
  const { questions, questionIndex, answer, optionArr, timer } = useAppSelector(
    (state) => state.questionState
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    let bool: boolean = !questions.length;
    if (!bool) {
      dispatch(getCurrentOptions(questions[questionIndex].options));
    } else {
      navigate("/category");
    }
  }, [questions.length]);

  const validate_round = (index: number, currentAnswer: string): void => {
    dispatch(validateRound({ answer: currentAnswer, index: index }));
    dispatch(generateQuestion(index + 1));
    if (questions.length === index + 1) {
      dispatch(isRoundDone(true));
      dispatch(getCurrentOptions([]));
    } else {
      dispatch(getCurrentOptions(questions[index + 1].options));
    }
  };

  useEffect(() => {
    if (timer < 0) {
      validate_round(questionIndex, "");
      dispatch(updateTimer(10));
    }
  }, [timer]);

  return (
    <>
      <Timer />
      <div className="quiz-question-heading">
        <span className="quiz-question-label">QUESTION {questionIndex + 1}</span>
        <span className="quiz-timer-value">{Math.max(timer, 0)}<small> sec</small></span>
      </div>
      <QuestionContainer className="quiz-question">
        {questions.length && questions[questionIndex].question}
      </QuestionContainer>
      <OptionsContainer className="quiz-options">
        {optionArr?.map((option, key) => {
          return (
            <OptionAnswer
              key={key}
              className={`quiz-answer${option === answer ? " is-selected" : ""}`}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  dispatch(getAnswer(option));
                }
              }}
              onClick={() => dispatch(getAnswer(option))}
            >
              <span className="quiz-answer-marker" aria-hidden="true">{String.fromCharCode(65 + key)}</span>
              <span>{option}</span>
              {option === answer && <span className="quiz-answer-check" aria-hidden="true">✓</span>}
            </OptionAnswer>
          );
        })}
      </OptionsContainer>
      <NextButton
        onClick={() => validate_round(questionIndex, answer)}
        disabled={answer === ""}
      >
        {questions.length === questionIndex + 1 ? "Done" : "Next"}
      </NextButton>
    </>
  );
};

export default Question;
