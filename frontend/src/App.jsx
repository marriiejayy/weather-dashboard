import { useState, useEffect } from 'react';
import { useWeather } from './hooks/useWeather';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import SearchBar from './components/SearchBar';
import ChatBot from './components/ChatBot'; 

function App() {
  const { weatherData, forecastData, loading, error, location, searchByCity, refreshData } = useWeather();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="weather-app min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Weather Dashboard
          </h1>
          <p className="text-white/80">Real-time weather tracking and forecasts</p>
        </header>

        {/* Online Status */}
        {!isOnline && (
          <div className="bg-yellow-500 text-white p-4 rounded-xl mb-6 text-center">
            You are currently offline. Some features may not be available.
          </div>
        )}

        {/* Search Bar */}
        <SearchBar 
          onSearch={searchByCity} 
          currentLocation={location}
          onRefresh={refreshData}
        />

        {/* Error Message */}
        {error && (
          <div className="bg-red-500 text-white p-4 rounded-xl mb-6 text-center">
            Error: {error}
          </div>
        )}

        {/* Main Content */}
        <div className="space-y-8">
          {/* Weather Card */}
          <WeatherCard weatherData={weatherData} loading={loading} />
          
          {/* Forecast  */}
          <ForecastList forecastData={forecastData} />
        </div>


        <footer className="mt-12 text-center text-white/60">
          <p>© 2025 | Weather Dashboard</p>
        </footer>
      </div>

      <ChatBot />
    </div>
  );
}

export default App;