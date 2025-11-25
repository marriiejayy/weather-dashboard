import { useState, useEffect, useRef } from 'react';

// Get API key from environment variables
const API_KEY = import.meta.env.VITE_APP_OPENWEATHER_API_KEY;

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState('');
  const hasFetched = useRef(false);

  // API Key validation function
  const validateApiKey = () => {
    if (!API_KEY || API_KEY === 'your_actual_api_key_here' || API_KEY.length < 20) {
      throw new Error(`
        ❌ Weather API Configuration Required:
        
        Please set up your OpenWeatherMap API key:
        
        1. For Local Development:
           - Create a .env file in your project root
           - Add: VITE_APP_OPENWEATHER_API_KEY=your_actual_api_key_here
        
        2. For Production:
           - Set VITE_APP_OPENWEATHER_API_KEY in your hosting platform
           - (Vercel/Netlify: Settings → Environment Variables)
        
        Get your free API key from: https://openweathermap.org/api
      `);
    }
  };

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        (error) => {
          console.log('Geolocation error:', error);
          reject(new Error('Location access denied. Using default city.'));
        },
        {
          timeout: 10000,
          enableHighAccuracy: false
        }
      );
    });
  };

  const fetchWeatherData = async (lat, lon, cityName = '') => {
    setLoading(true);
    setError(null);

    try {
      // Validate API key first
      validateApiKey();

      let url;
      if (cityName) {
        url = `${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`;
      } else {
        url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
      }

      console.log('🔍 Fetching weather data...');

      const response = await fetch(url);
      const data = await response.json();

      console.log('📡 API Response received');

      if (!response.ok) {
        if (data.cod === 401) {
          throw new Error(`
            Invalid API Key (Error 401)
            
            Your OpenWeatherMap API key appears to be invalid or not activated.
            
            Please check:
            • API key is correct in your environment variables
            • You've waited 10min-2hrs for activation
            • Key is active at: https://home.openweathermap.org/api_keys
          `);
        } else if (data.cod === 404) {
          throw new Error(`City "${cityName}" not found. Please check the spelling.`);
        } else if (data.cod === 429) {
          throw new Error('API rate limit exceeded. Please try again in a minute.');
        } else {
          throw new Error(data.message || `API Error: ${data.cod}`);
        }
      }

      // Success - we have valid weather data
      setWeatherData(data);
      setLocation(data.name);
      
      // Fetch forecast data
      const forecastUrl = `${BASE_URL}/forecast?lat=${data.coord.lat}&lon=${data.coord.lon}&appid=${API_KEY}&units=metric`;
      const forecastResponse = await fetch(forecastUrl);
      const forecastData = await forecastResponse.json();
      
      if (forecastResponse.ok) {
        setForecastData(forecastData);
      } else {
        console.warn('Forecast data unavailable');
      }

    } catch (err) {
      console.error('❌ Weather fetch error:', err);
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  };

  const searchByCity = (cityName) => {
    if (!cityName.trim()) {
      setError('Please enter a city name');
      return;
    }
    fetchWeatherData(null, null, cityName);
  };

  const refreshData = () => {
    if (weatherData) {
      fetchWeatherData(weatherData.coord.lat, weatherData.coord.lon);
    } else {
      // Fallback to a major city
      fetchWeatherData(null, null, 'London');
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      
      // Try to get location, but fallback to a major city
      getCurrentLocation()
        .then(({ lat, lon }) => {
          fetchWeatherData(lat, lon);
        })
        .catch((err) => {
          console.log('📍 Location failed, using default city');
          fetchWeatherData(null, null, 'London');
          // Don't set error for location denial - it's common
          if (!err.message.includes('denied')) {
            setError(err.message);
          }
        });
    }
  }, []);

  return {
    weatherData,
    forecastData,
    loading,
    error,
    location,
    searchByCity,
    refreshData
  };
};