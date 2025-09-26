import React from 'react';
import { Search } from 'lucide-react';

const SearchForm = ({ query, setQuery, cuisine, setCuisine, time, setTime, handleSearch, isLoading }) => {
  const cuisines = ['Italian', 'Mexican', 'Indian', 'Chinese', 'American', 'French', 'Japanese'];
  const times = ['Any', 'Quick'];

  return (
    <form onSubmit={handleSearch} className="mb-4">
      <div className="row g-3 align-items-end">
        <div className="col-md-6">
          <label htmlFor="query" className="form-label">Ingredient</label>
          <div className="input-group">
            <span className="input-group-text">
              <Search size={20} />
            </span>
            <input
              type="text"
              className="form-control"
              id="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., chicken"
              required
            />
          </div>
        </div>
        <div className="col-md-3">
          <label htmlFor="cuisine" className="form-label">Cuisine (Mood)</label>
          <select
            id="cuisine"
            className="form-select"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          >
            <option value="">All Cuisines</option>
            {cuisines.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <label htmlFor="time" className="form-label">Cooking Time</label>
          <select
            id="time"
            className="form-select"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          >
            {times.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="col-md-1">
          <button
            type="submit"
            className="btn btn-warning w-100"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              <Search size={20} />
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchForm;