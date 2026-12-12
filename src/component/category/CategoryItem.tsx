import { FC, useEffect } from 'react';
import {
  CategoryItemContainer,
  Passed,
  CategoryItemTitle,
} from '../../assets/css/main';
import { CategoryItemInterface } from '../../interface/redux';
import { useAppDispatch } from '../../redux/store';
import { getQuestions } from '../../redux/reducer/QuestionSlice';
import { QuestionsInterface } from '../../interface/redux';
import { useNavigate } from 'react-router-dom';

const CategoryItem: FC<CategoryItemInterface> = ({
  questions,
  icon,
  title,
  isPassed,
  backgroundColor
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const uname = localStorage.getItem('uname') || [];

  const validateCategory = (questionArray: QuestionsInterface[]) => {
    dispatch(getQuestions({ category: title, questions: questionArray }));
    navigate('/');
  };

  useEffect(() => {
    if (!uname.length) return navigate('/createAccount');
  }, [uname]);

  const Icon = icon;

  return (
    <CategoryItemContainer
      role="button"
      tabIndex={isPassed ? -1 : 0}
      aria-disabled={isPassed}
      onClick={() => !isPassed && validateCategory(questions)}
      onKeyDown={(event) => {
        if (!isPassed && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          validateCategory(questions);
        }
      }}
      className={`category-card${isPassed ? ' is-completed' : ''}`}
      style={{ '--category-accent': backgroundColor } as React.CSSProperties}
    >
      <div className="category-item-content">
        <div className="category-card-topline">
          <div className="category-item-icon"><Icon size={28} strokeWidth={1.8} aria-hidden="true" /></div>
          {isPassed && <Passed><span aria-hidden="true">✓</span> Completed</Passed>}
        </div>
        <div className="category-card-copy">
          <CategoryItemTitle>{title}</CategoryItemTitle>
          <span className="category-item-meta">{questions.length} questions <span aria-hidden="true">·</span> Quick quiz</span>
        </div>
        <span className="category-item-action">
          {isPassed ? 'Play again' : 'Explore topic'}
          <span className="category-action-arrow" aria-hidden="true">↗</span>
        </span>
      </div>
    </CategoryItemContainer>
  );
};

export default CategoryItem;
