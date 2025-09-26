Recipe Ideas for Taylor:-
-----------------------

A React-based web application for busy professionals like Taylor to find and share recipes based on ingredients, cuisine, or cooking time, using TheMealDB API.
Features

Search recipes for any ingredient (e.g., chicken, beef, tomato).
Filter by cuisine (e.g., Italian, Mexican) with dynamic updates when cuisine changes.
"Quick" filter to limit results to 5 recipes for faster cooking, with dynamic updates.
Save favorite recipes to localStorage.
Toggleable favorites list shown only when clicking the "Show Favorites" button.
Quick recipe summary with estimated prep time in the modal, parsed from instructions.
Shareable recipes with a button to share details natively (via Web Share API on supported devices) or via WhatsApp/Instagram links, showing "Shared successfully!" feedback.
View recipe details (ingredients, instructions) in a modal with a loading state.
Loading spinner for recipe details to improve UX.

Installation:-
-------------

git clone https://github.com/your-username/recipe-ideas.git
cd recipe-ideas
npm install
npm start

Dependencies:-
-------------

react: ^18.2.0
react-dom: ^18.2.0
lucide-react: ^0.4.0
bootstrap: ^5.3.0

API:-
----

Uses TheMealDB API (https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}) for any ingredient.

Limitations:-
-----------

"Quick" filter limits to 5 recipes due to API lacking cooking time data.
Cuisine filtering makes multiple API calls, which could be optimized.
Prep time is a basic estimate from instructions and may be "N/A" if no data is available.
Web Share API for native sharing is only supported on compatible mobile browsers (e.g., Chrome, Safari on iOS 12.2+); desktop users fall back to WhatsApp/Instagram links.
Instagram direct share may require manual copying due to platform limitations.
Shared links require additional routing for direct recipe access.

Deployment:-
-----------

Deployed on [CodeSandbox URL or Vercel URL]. Please replace this with your deployment link after testing.
AI Usage
I used Grok by xAI to debug the cuisine filtering logic, enable searching for any ingredient, implement dynamic filtering, add a loading state, a toggleable favorites list, quick recipe summaries, and a social media sharing feature with Web Share API and platform-specific fallbacks. Conversation conducted on September 25, 2025, from 09:08 PM IST onward.

Future Improvements:-
--------------------

Optimize cuisine filtering with fewer API calls.
Cache recipe details to avoid redundant fetches.
Add pagination for large result sets.
Add a "Clear Filters" button to reset cuisine and time.
Implement routing for shared recipe links.
Enhance Instagram sharing with a more robust direct message integration.
Add nutritional estimates using a third-party API (e.g., Edamam).

Submission Notes
This project was developed as part of a take-home challenge. The application is designed to meet Taylor's needs as a busy professional, with unique features like prep time summaries and social sharing to stand out. Tested locally and deployed for review.