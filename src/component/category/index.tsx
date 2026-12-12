import {
  CategoryCard,
  CategoryHeader,
  CategoryBody
} from "../../assets/css/main";
import CategoryItem from "./CategoryItem";
import { useAppSelector } from "../../redux/store";

export default function Category() {
  const { categories } = useAppSelector((state) => state.questionState);
  const completedCount = categories.filter((category) => category.passed).length;

  return (
    <CategoryCard>
      <div className="category-layout">
        <header className="category-intro">
          <div className="category-eyebrow"><span className="category-eyebrow-dot" /> DAILY QUIZ</div>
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
