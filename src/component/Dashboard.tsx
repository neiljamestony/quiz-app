import { DashboardCard } from "../assets/css/main";
import { useAppSelector } from "../redux/store";
import Question from "./Question";
import Round from "./Round";
import Message from "./Message";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Dashboard() {
  const { score, isDone } = useAppSelector(
    (state) => state.questionState
  );
  const uname = localStorage.getItem("uname") || [];
  const navigate = useNavigate();

  useEffect(() => {
    if (!uname.length) return navigate("/createAccount");
  }, [uname]);

  return (
    <main className="quiz-page">
      <div className="quiz-shell">
        <div className="quiz-topline"><Sparkles className="quiz-brand-mark" size={17} aria-hidden="true" /><span>QUICKQUEST</span></div>
        <Round />
        <DashboardCard className="quiz-card">
          {isDone ? <Message score={score} /> : <Question />}
        </DashboardCard>
      </div>
    </main>
  );
}
