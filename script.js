const URL_BASE = 'https://api.openweathermap.org/data/2.5/weather'
const API_KEY = '47a6494b1e3722c1f390a3d6aaba7f4b';

const form = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherData = document.getElementById('weatherData');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;
  fetchWeatherData(city);
});

function fetchWeatherData(city) {
  weatherData.textContent = 'Loading...';

  fetch(`${URL_BASE}?q=${city}&appid=${API_KEY}&units=metric`)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found!");
      }
      return response.json()
    })
    .then(data => showWeatherData(data))
    .catch(error => {
      weatherData.textContent = 'City not found ❌';
      console.error(error);
    })
}

function showWeatherData(data) {
  weatherData.innerHTML = '';

  const cityName = data.name;
  const countryName = data.sys.country
  const temp = Math.round(data.main.temp);
  const humidity = data.main.humidity
  const description = data.weather[0].description;
  const icon = data.weather[0].icon || '01d';


  const titleCity = document.createElement('h2');
  titleCity.textContent = `${cityName}, ${countryName}`;

  const infoTemp = document.createElement('p');
  infoTemp.textContent = `Temperature: ${temp}°C`;

  const infoHumidity = document.createElement('p');
  infoHumidity.textContent = `Humidity: ${humidity}%`;

  const infoIcon = document.createElement('img');
  infoIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  infoIcon.alt = description;
  infoIcon.width = 80;
  infoIcon.height = 80;

  const descriptInfo = document.createElement('p');
  descriptInfo.textContent = `Weather: ${description.charAt(0).toUpperCase() + description.slice(1)}`;

  weatherData.append(titleCity, infoTemp, descriptInfo, infoIcon, infoHumidity);
}





