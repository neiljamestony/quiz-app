import { useEffect } from "react";
import { LinearTimerContainer, LinearTimerBar } from "../assets/css/main";
import { useAppSelector, useAppDispatch } from "../redux/store";
import { updateTimer } from "../redux/reducer/QuestionSlice";

const LinearTimer = () => {
  const dispatch = useAppDispatch();
  const { timer } = useAppSelector((state) => state.questionState);

  useEffect(() => {
    const timeInterval = setInterval(() => {
      dispatch(updateTimer(timer - 1));
    }, 1000);

    return () => {
      clearInterval(timeInterval);
    };
  }, [timer]);

  const progress = Math.max(0, Math.min(100, (timer * 100) / 10));

  return (
    <LinearTimerContainer className={timer <= 3 ? "quiz-timer is-low" : "quiz-timer"}>
      <LinearTimerBar style={{ width: `${progress}%` }} />
    </LinearTimerContainer>
  );
};

export default LinearTimer;
