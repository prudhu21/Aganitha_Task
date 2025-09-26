import React from 'react';
import { Eye, Heart } from 'lucide-react';

const RecipeList = ({ recipes, toggleFavorite, fetchRecipeDetails, favorites, error }) => {
  if (error && !recipes.length) return null;

  return (
    <div className="row g-4">
      {recipes.map((recipe) => (
        <div key={recipe.idMeal} className="col-md-4">
          <div className="card h-100">
            <img src={recipe.strMealThumb} className="card-img-top" alt={recipe.strMeal} />
            <div className="card-body">
              <h5 className="card-title">{recipe.strMeal}</h5>
              <div className="d-flex justify-content-between align-items-center mt-3">
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => fetchRecipeDetails(recipe.idMeal)}
                  data-bs-toggle="modal"
                  data-bs-target="#recipeModal"
                >
                  <Eye size={16} className="me-1" /> View Details
                </button>
                <button
                  className={`btn btn-sm ${favorites.some((fav) => fav.idMeal === recipe.idMeal) ? 'btn-danger' : 'btn-outline-danger'}`}
                  onClick={() => toggleFavorite(recipe)}
                >
                  <Heart size={16} className="me-1" /> Favorite
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeList;