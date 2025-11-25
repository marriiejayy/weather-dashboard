const ForecastList = ({ forecastData }) => {
  if (!forecastData) {
    return (
      <div className="glass-effect rounded-xl p-6 text-center">
        <p className="text-white/80">Forecast data loading...</p>
      </div>
    );
  }

  const groupForecastsByDay = (list) => {
    const grouped = {};
    list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(item);
    });
    return grouped;
  };

  const getDailyForecast = (dailyData) => {
    const temps = dailyData.map(item => item.main.temp);
    const minTemp = Math.min(...temps);
    const maxTemp = Math.max(...temps);

    const middayIndex = Math.floor(dailyData.length / 2);
    const representativeWeather = dailyData[middayIndex]?.weather[0] || dailyData[0].weather[0];

    return {
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp),
      weather: representativeWeather,
      date: dailyData[0].dt
    };
  };

  const groupedForecasts = groupForecastsByDay(forecastData.list);
  const dailyForecasts = Object.values(groupedForecasts)
    .slice(0, 5)
    .map(getDailyForecast);

  const formatDay = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        5-Day Forecast
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {dailyForecasts.map((day, index) => (
          <div
            key={index}
            className="glass-effect rounded-xl p-4 text-white fade-in text-center"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <p className="font-semibold mb-2 text-sm lg:text-base">
              {formatDay(day.date)}
            </p>
            
            <img
              src={`https://openweathermap.org/img/wn/${day.weather.icon}.png`}
              alt={day.weather.description}
              className="w-12 h-12 mx-auto mb-2"
            />
            
            <p className="text-sm capitalize mb-2 hidden sm:block">
              {day.weather.description}
            </p>
            <p className="text-xs capitalize mb-2 sm:hidden">
              {day.weather.main}
            </p>
            
            <div className="flex justify-center gap-3 text-sm font-semibold">
              <span>{day.maxTemp}°</span>
              <span className="text-white/60">{day.minTemp}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;