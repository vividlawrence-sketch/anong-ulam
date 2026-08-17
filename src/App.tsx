import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Recipes } from './pages/Recipes';
import { RecipeDetail } from './pages/RecipeDetail';
import { Favorites } from './pages/Favorites';
import { AnoMeronSaRef } from './pages/AnoMeronSaRef';
import { About } from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-cream pb-20 sm:pb-0">
        <Header />
        <main className="mx-auto max-w-3xl px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/ref" element={<AnoMeronSaRef />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
