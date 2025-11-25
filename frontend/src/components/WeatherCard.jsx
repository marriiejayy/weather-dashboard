import { useState, useEffect } from 'react';

const WeatherCard = ({ weatherData, loading }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <div className="weather-card rounded-2xl p-8 text-center flex items-center justify-center min-h-[400px]">
        <div>
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-600">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="weather-card rounded-2xl p-8 text-center flex items-center justify-center min-h-[400px]">
        <p className="text-red-500">Unable to load weather data</p>
      </div>
    );
  }

  const { main, weather, wind, name, sys } = weatherData;
  const currentWeather = weather[0];

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="weather-card rounded-2xl p-6 lg:p-8 fade-in min-h-[600px] flex flex-col justify-center">

      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">{name}, {sys.country}</h1>
        <p className="text-gray-600 text-lg mb-1">
          {currentTime.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
        <p className="text-gray-600 text-lg">{currentTime.toLocaleTimeString()}</p>
      </div>

      {/* Main Weather Info  */}
      <div className="flex flex-col items-center justify-center mb-8">
        <div className="flex items-center justify-center gap-6 mb-6">
          <img
            src={getWeatherIcon(currentWeather.icon)}
            alt={currentWeather.description}
            className="weather-icon w-24 h-24 lg:w-32 lg:h-32"
          />
          <div className="text-center">
            <p className="text-5xl lg:text-6xl font-bold text-gray-800 mb-2">{Math.round(main.temp)}°C</p>
            <p className="text-xl lg:text-2xl text-gray-600 capitalize">{currentWeather.description}</p>
          </div>
        </div>
        
        <div className="text-lg text-gray-600 mb-2">
          Feels like {Math.round(main.feels_like)}°C
        </div>
      </div>

      {/* Weather Stats Grid  */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
        <div className="glass-effect rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Humidity</p>
          <p className="text-xl font-semibold">{main.humidity}%</p>
        </div>
        <div className="glass-effect rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Wind</p>
          <p className="text-xl font-semibold">{wind.speed} m/s</p>
        </div>
        <div className="glass-effect rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Pressure</p>
          <p className="text-xl font-semibold">{main.pressure} hPa</p>
        </div>
        <div className="glass-effect rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Visibility</p>
          <p className="text-xl font-semibold">{weatherData.visibility ? (weatherData.visibility / 1000).toFixed(1) + ' km' : 'N/A'}</p>
        </div>
      </div>

      {/* Additional Info Grid  */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-2xl mx-auto">
        <div className="text-center">
          <p className="text-sm text-gray-600">Min Temp</p>
          <p className="text-lg font-semibold">{Math.round(main.temp_min)}°C</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Max Temp</p>
          <p className="text-lg font-semibold">{Math.round(main.temp_max)}°C</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Sunrise</p>
          <p className="text-lg font-semibold">{formatTime(sys.sunrise)}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Sunset</p>
          <p className="text-lg font-semibold">{formatTime(sys.sunset)}</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;