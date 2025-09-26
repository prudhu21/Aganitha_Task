import React, { useState, useEffect } from 'react';
import SearchForm from './components/SearchForm';
import RecipeList from './components/RecipeList';
import FavoritesList from './components/FavoritesList';
import RecipeModal from './components/RecipeModal';
import { Heart } from 'lucide-react';

const App = () => {
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [time, setTime] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage when updated
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Trigger search when cuisine or time changes
  useEffect(() => {
    if (query) {
      handleSearch({ preventDefault: () => {} });
    }
  }, [cuisine, time]);

  // Handle search by ingredient
  const handleSearch = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setRecipes([]);

    if (!query.trim()) {
      setError('Please enter an ingredient to search.');
      setIsLoading(false);
      return;
    }

    try {
      const ingredient = encodeURIComponent(query.trim().toLowerCase());
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
      );
      const data = await response.json();
      if (process.env.NODE_ENV !== 'production') {
        console.log('API Response:', data);
      }
      if (data.meals) {
        let filteredRecipes = data.meals;
        // Apply cuisine filter
        if (cuisine) {
          const detailsPromises = filteredRecipes.slice(0, 20).map(async (recipe) => {
            const res = await fetch(
              `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipe.idMeal}`
            );
            const details = await res.json();
            return details.meals && details.meals[0].strArea === cuisine ? recipe : null;
          });
          filteredRecipes = (await Promise.all(detailsPromises)).filter(Boolean);
        }
        // Apply time filter (approximated by limiting results for "Quick")
        if (time === 'Quick') {
          filteredRecipes = filteredRecipes.slice(0, 5);
        }
        setRecipes(filteredRecipes);
        if (filteredRecipes.length === 0) {
          setError(`No recipes found for "${query}"${cuisine ? ` with ${cuisine} cuisine` : ''}. Try another ingredient or cuisine.`);
        }
      } else {
        setError(`No recipes found for "${query}". Try another ingredient or check your connection.`);
      }
    } catch (err) {
      if (process.env.NODE_ENV !== 'production') {
        console.error('Search Error:', err);
      }
      setError('Failed to fetch recipes. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch recipe details for modal
  const fetchRecipeDetails = async (id) => {
    setIsDetailsLoading(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await response.json();
      if (process.env.NODE_ENV !== 'production') {
        console.log('Recipe Details:', data);
      }
      if (data.meals) {
        const recipe = data.meals[0];
        // Estimate time from instructions (basic heuristic)
        const timeMatch = (recipe.strInstructions || '').match(/(\d+)\s*(min|hour)/i);
        const prepTime = timeMatch ? `${timeMatch[1]} ${timeMatch[2]}` : 'N/A';
        setSelectedRecipe({ ...recipe, prepTime });
      } else {
        setError('Failed to fetch recipe details.');
      }
    } catch (err) {
      if (process.env.NODE_ENV !== 'production') {
        console.error('Details Error:', err);
      }
      setError('Failed to fetch recipe details.');
    } finally {
      setIsDetailsLoading(false);
    }
  };

  // Toggle favorite status
  const toggleFavorite = (recipe) => {
    if (favorites.some((fav) => fav.idMeal === recipe.idMeal)) {
      setFavorites(favorites.filter((fav) => fav.idMeal !== recipe.idMeal));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  // Toggle favorites list visibility
  const toggleFavoritesVisibility = () => {
    setShowFavorites(!showFavorites);
  };

  return (
    <div className="container my-5">
      <h1 className="display-4 text-center text-warning mb-4">Recipe Ideas for Taylor</h1>
      <p className="text-center text-muted mb-4">
        Find recipes based on ingredients, cuisine, or cooking time!
      </p>
      <div className="d-flex justify-content-end mb-3">
        <button
          className={`btn ${showFavorites ? 'btn-outline-warning' : 'btn-warning'}`}
          onClick={toggleFavoritesVisibility}
          disabled={favorites.length === 0}
        >
          <Heart size={20} className="me-2" />
          {showFavorites ? 'Hide Favorites' : `Show Favorites (${favorites.length})`}
        </button>
      </div>
      <SearchForm
        query={query}
        setQuery={setQuery}
        cuisine={cuisine}
        setCuisine={setCuisine}
        time={time}
        setTime={setTime}
        handleSearch={handleSearch}
        isLoading={isLoading}
      />
      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <svg className="bi flex-shrink-0 me-2" width="24" height="24" role="img" aria-label="Danger:">
            <use xlinkHref="#exclamation-triangle-fill" />
          </svg>
          {error}
        </div>
      )}
      {showFavorites && favorites.length > 0 && (
        <FavoritesList favorites={favorites} toggleFavorite={toggleFavorite} />
      )}
      <RecipeList
        recipes={recipes}
        toggleFavorite={toggleFavorite}
        fetchRecipeDetails={fetchRecipeDetails}
        favorites={favorites}
        error={error}
      />
      <RecipeModal selectedRecipe={selectedRecipe} isDetailsLoading={isDetailsLoading} />
    </div>
  );
};

export default App;