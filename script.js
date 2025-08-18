const API_KEY = '4082281c4006478d864113924252707';

const locInput = document.getElementById('location-input');
const form = document.getElementById('location-form');
const card = document.getElementById('weather-card');
const locNameEl = document.getElementById('loc-name');
const locTimeEl = document.getElementById('loc-time');
const tempEl = document.getElementById('temp');
const condEl = document.getElementById('condition');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const city = locInput.value.trim();
  if (!city) return alert("Please enter a city name.");

  await fetchWeather(city);
});

async function fetchWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Status: ${res.status}`);
    const data = await res.json();

    const { name, localtime } = data.location;
    const temp = data.current.temp_c;
    const condition = data.current.condition.text;

    locNameEl.innerText = name;
    locTimeEl.innerText = localtime;
    tempEl.innerText = `${temp}°C`;
    condEl.innerText = condition;
    card.hidden = false;
  } catch (err) {
    console.error('Fetch error:', err);
    alert(`Could not fetch weather for "${city}". Please try again.`);
  }
}

// Initial load (Lucknow by default)
fetchWeather('Lucknow');






