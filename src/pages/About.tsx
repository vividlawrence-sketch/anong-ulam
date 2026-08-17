import { BowlLogo } from '../components/icons';

export function About() {
  return (
    <div className="pb-6">
      <div className="text-center">
        <BowlLogo size={48} className="mx-auto text-mango-dark" />
        <h1 className="font-display mt-2 text-2xl font-800 text-ink">About Anong Ulam?</h1>
      </div>

      <div className="mt-6 space-y-4 rounded-2xl border border-cream-dark bg-white p-5 text-sm leading-relaxed text-ink-soft">
        <p>
          <strong className="text-ink">Anong Ulam?</strong> is a simple random Filipino ulam generator built for the
          age-old struggle: <em>"Hindi mo alam lulutuin?"</em> Just pick a budget, press the button, and get a
          complete dish — description, ingredients, cost estimate, and step-by-step recipe — ready to cook.
        </p>
        <p>
          The app includes over 100 everyday Filipino dishes covering chicken, pork, beef, fish, seafood, vegetables,
          eggs, tofu, ground meat, and noodles — the kind of ulam commonly cooked in Filipino households using
          ingredients from the wet market, supermarket, or sari-sari store.
        </p>
        <p>
          <strong className="text-ink">Ano Meron sa Ref?</strong> lets you list what you already have at home and
          finds recipes that need the fewest extra ingredients — great for using up what's left in the fridge.
        </p>
        <p>
          Tap the heart icon on any recipe to save it to <strong className="text-ink">Favorites</strong>, stored
          right on your device so they're there next time you open the app.
        </p>
        <div className="rounded-xl bg-cream-dark/50 p-4 text-xs text-ink-soft">
          <strong className="text-ink">A note on prices:</strong> All prices shown are estimated Philippine market
          prices based on typical grocery, supermarket, and wet market costs. They are reasonable estimates, not live
          or exact prices — actual cost may vary depending on your location, store, brand, and the season. Use them
          as a general budgeting guide.
        </div>
      </div>
    </div>
  );
}
