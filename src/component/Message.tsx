import React from "react";
import Great from "../assets/img/best-seller.png";
import GoodJob from "../assets/img/like.png";
import { MessageInterface } from "../interface/redux";
import {
  MessageContainer,
  MessageBox,
  TakeAnotherQuiz,
  MessageSubContainer,
} from "../assets/css/main";
import { useAppDispatch } from "../redux/store";
import { resetRound } from "../redux/reducer/QuestionSlice";

const Message: React.FC<MessageInterface> = ({ score }) => {
  const dispatch = useAppDispatch();
  const onTakeAnotherQuiz = () => dispatch(resetRound([]));
  const isGreat = score > 5;
  return (
    <MessageContainer className="result-view">
      <div className="result-confetti" aria-hidden="true">✦</div>
      <MessageSubContainer className="result-content">
        <div className="result-eyebrow">QUIZ COMPLETE</div>
        <img
          src={isGreat ? Great : GoodJob}
          alt=""
          className="result-illustration"
        />
        <div className="result-score-label">YOUR SCORE</div>
        <div className="result-score"><span>{score}</span><small> / {10}</small></div>
        <MessageBox className="result-message">
          {isGreat ? "You did a great job!" : "Keep learning, you're getting there!"}
        </MessageBox>
        <p className="result-subtitle">Every round is a chance to get better. Ready for another?</p>
      </MessageSubContainer>
      <TakeAnotherQuiz className="result-button" onClick={onTakeAnotherQuiz}>
        Take another quiz <span aria-hidden="true">→</span>
      </TakeAnotherQuiz>
    </MessageContainer>

  );
};

export default Message;
