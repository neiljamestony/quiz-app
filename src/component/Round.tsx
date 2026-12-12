import { useAppSelector } from "../redux/store";
import { RoundContainer, RoundItem } from "../assets/css/main";

export default function Round() {
  const { questions, questionIndex } = useAppSelector((state) => state.questionState);
  return (
    <RoundContainer className="quiz-rounds">
      {questions?.map((question, key) => {
        return (
          <RoundItem
            key={key}
            className={`quiz-round-item${question.status === "done" ? (question.isCorrect ? " is-correct" : " is-incorrect") : key === questionIndex ? " is-current" : ""}`}
            aria-label={`Question ${key + 1}${question.status === "done" ? (question.isCorrect ? ", correct" : ", incorrect") : key === questionIndex ? ", current" : ", upcoming"}`}

          >
            {key + 1}
          </RoundItem>
        );
      })}
    </RoundContainer>
  );
}
