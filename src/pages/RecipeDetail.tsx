import { Link, useNavigate, useParams } from 'react-router-dom';
import { getRecipeById } from '../data/recipes';
import { RecipeResultCard } from '../components/RecipeResultCard';
import { IconArrowLeft, IconSearchOff } from '../components/icons';

export function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const recipe = id ? getRecipeById(id) : undefined;

  if (!recipe) {
    return (
      <div className="mt-10 text-center">
        <IconSearchOff size={36} strokeWidth={1.6} className="mx-auto text-ink-soft/60" />
        <p className="mt-2 text-ink-soft">Ulam not found.</p>
        <Link to="/recipes" className="mt-4 inline-flex items-center gap-1 font-semibold text-mango-dark">
          <IconArrowLeft size={16} strokeWidth={2} /> Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-1 text-sm font-semibold text-ink-soft hover:text-ink"
      >
        <IconArrowLeft size={16} strokeWidth={2} /> Back
      </button>
      <RecipeResultCard recipe={recipe} />
    </div>
  );
}
