import { Link, useNavigate, useParams } from 'react-router-dom';
import { getRecipeById } from '../data/recipes';
import { RecipeResultCard } from '../components/RecipeResultCard';

export function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const recipe = id ? getRecipeById(id) : undefined;

  if (!recipe) {
    return (
      <div className="mt-10 text-center">
        <div className="text-4xl">🤷</div>
        <p className="mt-2 text-ink-soft">Ulam not found.</p>
        <Link to="/recipes" className="mt-4 inline-block font-semibold text-mango-dark">
          ← Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => navigate(-1)} className="mb-4 text-sm font-semibold text-ink-soft hover:text-ink">
        ← Back
      </button>
      <RecipeResultCard recipe={recipe} />
    </div>
  );
}
