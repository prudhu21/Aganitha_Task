import React, { useState } from 'react';

const RecipeModal = ({ selectedRecipe, isDetailsLoading }) => {
  const [showShareSuccess, setShowShareSuccess] = useState(false);

  if (!selectedRecipe && !isDetailsLoading) return null;

  const handleShare = () => {
    if (navigator.share) {
      // Web Share API for native sharing
      const shareText = `Recipe: ${selectedRecipe.strMeal}\n\nIngredients:\n${Array.from({ length: 20 }, (_, i) => {
        const ingredient = selectedRecipe[`strIngredient${i + 1}`];
        const measure = selectedRecipe[`strMeasure${i + 1}`];
        return ingredient ? `- ${measure} ${ingredient}` : '';
      }).filter(Boolean).join('\n')}\n\nInstructions: ${selectedRecipe.strInstructions || 'No instructions available.'}\n\nCheck it out: ${window.location.href}`;
      navigator.share({
        title: selectedRecipe.strMeal,
        text: shareText,
        url: window.location.href,
      })
        .then(() => {
          setShowShareSuccess(true);
          setTimeout(() => setShowShareSuccess(false), 2000); // Hide after 2 seconds
        })
        .catch((err) => {
          console.error('Error sharing:', err);
          fallbackShare();
        });
    } else {
      // Fallback for platforms like WhatsApp or Instagram
      fallbackShare();
    }
  };

  const fallbackShare = () => {
    const shareText = `Recipe: ${selectedRecipe.strMeal}\n\nIngredients:\n${Array.from({ length: 20 }, (_, i) => {
      const ingredient = selectedRecipe[`strIngredient${i + 1}`];
      const measure = selectedRecipe[`strMeasure${i + 1}`];
      return ingredient ? `- ${measure} ${ingredient}` : '';
    }).filter(Boolean).join('\n')}\n\nInstructions: ${selectedRecipe.strInstructions || 'No instructions available.'}\n\nLink: ${window.location.href}`;
    const encodedText = encodeURIComponent(shareText);
    
    // WhatsApp share link
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
    // Instagram direct share (note: Instagram requires a direct message context, limited support)
    const instagramUrl = `https://www.instagram.com/direct/new/?text=${encodedText}`;
    
    // Open share options in new tabs
    window.open(whatsappUrl, '_blank');
    window.open(instagramUrl, '_blank');
    alert('Sharing not fully supported. Opened WhatsApp and Instagram with recipe details. Copy the text manually if needed.');
  };

  return (
    <div className="modal fade" id="recipeModal" tabIndex={-1} aria-labelledby="recipeModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          {isDetailsLoading ? (
            <div className="modal-body text-center">
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              <span> Loading recipe details...</span>
            </div>
          ) : (
            <>
              <div className="modal-header">
                <h5 className="modal-title" id="recipeModalLabel">{selectedRecipe.strMeal}</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <img src={selectedRecipe.strMealThumb} className="img-fluid mb-3" alt={selectedRecipe.strMeal} />
                <p><strong>Category:</strong> {selectedRecipe.strCategory || 'N/A'}</p>
                <p><strong>Cuisine:</strong> {selectedRecipe.strArea || 'N/A'}</p>
                <p><strong>Prep Time:</strong> {selectedRecipe.prepTime}</p>
                <p><strong>Instructions:</strong> {selectedRecipe.strInstructions || 'No instructions available.'}</p>
                <h6>Ingredients:</h6>
                <ul>
                  {Array.from({ length: 20 }, (_, i) => {
                    const ingredient = selectedRecipe[`strIngredient${i + 1}`];
                    const measure = selectedRecipe[`strMeasure${i + 1}`];
                    return ingredient ? <li key={i}>{measure} {ingredient}</li> : null;
                  })}
                </ul>
                <div className="mt-3">
                  <strong>Share this recipe:</strong>
                  <button type="button" className="btn btn-info" onClick={handleShare}>
                    Share
                  </button>
                  {showShareSuccess && <span className="text-success ms-2">Shared successfully!</span>}
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;