import React from 'react';
import { Heart } from 'lucide-react';

const FavoritesList = ({ favorites, toggleFavorite }) => {
  if (favorites.length === 0) return null;

  return (
    <div className="mb-4">
      <h2 className="h4 text-warning">Favorites</h2>
      <div className="row row-cols-1 row-cols-md-3 g-4">
        {favorites.map((recipe) => (
          <div key={recipe.idMeal} className="col">
            <div className="card h-100">
              <img src={recipe.strMealThumb} className="card-img-top" alt={recipe.strMeal} />
              <div className="card-body">
                <h5 className="card-title">{recipe.strMeal}</h5>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => toggleFavorite(recipe)}
                >
                  <Heart size={16} fill="red" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;