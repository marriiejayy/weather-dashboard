import { useState, useRef } from 'react';

const SearchBar = ({ onSearch, currentLocation, onRefresh }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      inputRef.current?.blur();
    }
  };

  const handleRefresh = () => {
    onRefresh();
  };

  return (
    <div className="mb-6 lg:mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 lg:gap-4 mb-4">
        <div className="flex-1">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-500"
          />
        </div>
        
        <div className="flex gap-3 lg:gap-4">
          <button
            type="submit"
            className="flex-1 sm:flex-none px-6 py-3  bg-blue-500 text-white rounded-xl hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Search
          </button>

          <button
            type="button"
            onClick={handleRefresh}
            className="flex-1 sm:flex-none px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Refresh
          </button>
        </div>
      </form>
      {currentLocation && (
        <p className="text-white text-center text-sm lg:text-base">
          Currently showing weather for: <span className="font-semibold">{currentLocation}</span>
        </p>
      )}
    </div>
  );
};

export default SearchBar;