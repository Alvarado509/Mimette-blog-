import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SavedRecipesProvider } from './components/SavedRecipesContext';
import { ScrollToTop } from './components/ScrollToTop';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RecipesPage } from './pages/RecipesPage';
import { CategoryPage } from './pages/CategoryPage';
import { RecipePage } from './pages/RecipePage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticlePage } from './pages/ArticlePage';
import { MealPlansPage } from './pages/MealPlansPage';
import { AboutPage } from './pages/AboutPage';
import { SavedRecipesPage } from './pages/SavedRecipesPage';
import { SearchPage } from './pages/SearchPage';
import { LegalPage } from './pages/LegalPage';
import { KitchenGuidePage } from './pages/KitchenGuidePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <SavedRecipesProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FFFCF8] text-[#302824]">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/recipes" element={<RecipesPage />} />
              <Route path="/recipes/:slug" element={<RecipePage />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/articles/:slug" element={<ArticlePage />} />
              <Route path="/meal-plans" element={<MealPlansPage />} />
              <Route path="/guide" element={<KitchenGuidePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/saved" element={<SavedRecipesPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/privacy" element={<LegalPage mode="privacy" />} />
              <Route path="/terms" element={<LegalPage mode="terms" />} />
              <Route path="/contact" element={<LegalPage mode="contact" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </SavedRecipesProvider>
  );
}
