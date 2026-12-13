import {
  CategoryCard,
  CategoryHeader,
  CategoryBody
} from "../../assets/css/main";
import CategoryItem from "./CategoryItem";
import { useAppSelector } from "../../redux/store";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function Category() {
  const { categories } = useAppSelector((state) => state.questionState);
  const completedCount = categories.filter((category) => category.passed).length;
  const [welcomeUser, setWelcomeUser] = useState("");

  useEffect(() => {
    const username = sessionStorage.getItem("welcomeUser");
    if (username) {
      setWelcomeUser(username);
      sessionStorage.removeItem("welcomeUser");
    }
  }, []);

  return (
    <CategoryCard>
      <div className="category-layout">
        {welcomeUser && (
          <div className="welcome-banner" role="status">
            <span className="welcome-banner-icon" aria-hidden="true"><Sparkles size={18} /></span>
            <div><strong>Welcome, {welcomeUser}!</strong><span>Your quiz corner is ready. Pick a topic to begin.</span></div>
            <button type="button" aria-label="Dismiss welcome message" onClick={() => setWelcomeUser("")}>×</button>
          </div>
        )}
        <header className="category-intro">
          <div className="category-eyebrow"><Sparkles className="category-brand-icon" size={15} aria-hidden="true" /> QUICKQUEST</div>
          <h1>Choose your<br /><span>next challenge.</span></h1>
          <p>Pick a topic that sparks your curiosity. Every round is a fresh chance to learn something new.</p>
        </header>
        <div className="category-summary">
          <span className="category-summary-count">{categories.length}</span>
          <span>topics to explore</span>
          {completedCount > 0 && <span className="category-summary-done">{completedCount} completed</span>}
        </div>
        <CategoryBody>
        {categories.map((category, key) => {
          return (
            <CategoryItem
              isPassed={category.passed}
              title={category.category}
              questions={category.questions}
              icon={category.icon}
              key={key}
              backgroundColor={category.backgroundColor}
            />
          );
        })}
        </CategoryBody>
      </div>
    </CategoryCard>
  );
}
