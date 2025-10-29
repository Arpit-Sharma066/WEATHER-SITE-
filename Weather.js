const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': '21237f83fcmsh699652e55c6d348p139d03jsnbc024754af27',
    'x-rapidapi-host': 'rapidweather.p.rapidapi.com'
  }
};

function kelvinToCelsius(k) {
  return (k - 273.15).toFixed(1);
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
  else console.warn(`Element with id ${id} not found.`);
}

async function fetchWeather(city = 'Delhi,IN', prefix = 'delhi') {
  const url = `https://rapidweather.p.rapidapi.com/data/2.5/forecast?q=${encodeURIComponent(city)}`;

  try {
    const response = await fetch(url, options);

    if (response.status === 429) {
      alert(`Rate limit exceeded. Please wait before retrying.`);
      return;
    }

    if (!response.ok) {
      alert(`Error fetching weather: ${response.statusText}`);
      return;
    }

    const data = await response.json();
    console.log(`${city} Weather Data:`, data);

    if (!data.list || data.list.length === 0) {
      alert(`No forecast data available for ${city}.`);
      return;
    }

    const first = data.list[0];
    const main = first.main;

    setText(`${prefix}-temperature`, `Temperature: ${kelvinToCelsius(main.temp)} °C`);
    setText(`${prefix}-feels_like`, `Feels Like: ${kelvinToCelsius(main.feels_like)} °C`);
    setText(`${prefix}-temp_min`, `Temp Min: ${kelvinToCelsius(main.temp_min)} °C`);
    setText(`${prefix}-temp_max`, `Temp Max: ${kelvinToCelsius(main.temp_max)} °C`);
    setText(`${prefix}-pressure`, `Pressure: ${main.pressure} hPa`);
    setText(`${prefix}-humidity`, `Humidity: ${main.humidity} %`);
    setText(`${prefix}-wind`, `Wind Speed: ${first.wind.speed} m/s`);
    setText(`${prefix}-weather-desc`, `Condition: ${first.weather[0].description}`);

  } catch (error) {
    console.error(`Error fetching weather for ${city}:`, error);
    alert('Failed to fetch weather data. Please try again later.');
  }
}

function getWeather() {
  const input = document.getElementById('search');
  const city = input.value.trim();

  if (!city) {
    alert('Please enter a city name.');
    return;
  }

  // Optional: Clear existing values
  const fields = [
    'temperature', 'feels_like', 'temp_min', 'temp_max',
    'pressure', 'humidity', 'wind', 'weather-desc'
  ];
  fields.forEach(field => setText(`delhi-${field}`, ''));

  fetchWeather(city, 'delhi');
}

// Load Delhi weather on page load
document.addEventListener('DOMContentLoaded', () => {
  fetchWeather('Delhi,IN', 'delhi');
});
