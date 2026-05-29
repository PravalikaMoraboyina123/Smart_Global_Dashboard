const countryInput = document.getElementById('countryInput');
const searchBtn = document.getElementById('searchBtn');
const loader = document.getElementById('loader');
const kpiSection = document.getElementById('kpiSection');
const countryCard = document.getElementById('countries');
const weatherCard = document.getElementById('weather');
const detailsCard = document.getElementById('details');

let map;

const weatherIconMap = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '🌥️', 45: '🌫️', 48: '🌫️',
  51: '🌦️', 53: '🌦️', 55: '🌦️', 61: '🌧️', 63: '🌧️', 65: '🌧️',
  71: '🌨️', 73: '🌨️', 75: '🌨️', 80: '🌦️', 81: '🌧️', 82: '⛈️', 95: '⛈️', 96: '⛈️', 99: '⛈️'
};

function setLoading(isLoading) {
  loader.classList.toggle('hidden', !isLoading);
  searchBtn.disabled = isLoading;
}

function showSkeleton() {
  countryCard.className = 'glass-panel dash-card skeleton-card';
  weatherCard.className = 'glass-panel dash-card skeleton-card';
  detailsCard.className = 'glass-panel dash-card skeleton-card';
  countryCard.innerHTML = '';
  weatherCard.innerHTML = '';
  detailsCard.innerHTML = '';
  kpiSection.innerHTML = '';
}

function showError(message) {
  countryCard.innerHTML = `<div class="error-box">${message}</div>`;
  weatherCard.innerHTML = `<div class="error-box">Unable to load weather data. Please try another country.</div>`;
  detailsCard.innerHTML = `<div class="error-box">Unable to load country details right now.</div>`;
}

function renderKpi(countryData, weatherData) {
  const currencyName = countryData.currencies ? Object.values(countryData.currencies)[0]?.name || 'N/A' : 'N/A';
  const currencyCode = countryData.currencies ? Object.keys(countryData.currencies)[0] : 'N/A';
  const cards = [
    { label: 'Country', value: countryData.name.common, trend: countryData.region || 'Region' },
    { label: 'Population', value: countryData.population.toLocaleString(), trend: 'Live population estimate' },
    { label: 'Capital', value: countryData.capital?.[0] || 'N/A', trend: 'Administrative center' },
    { label: 'Currency', value: `${currencyCode} • ${currencyName}`, trend: 'Official currency' },
    { label: 'Temperature', value: `${weatherData.current.temperature_2m}°C`, trend: 'Current weather' },
    { label: 'Region', value: countryData.region || 'N/A', trend: 'Continent / region' },
  ];
  kpiSection.innerHTML = cards.map(card => `
    <article class="kpi-card glass-panel">
      <p class="kpi-label">${card.label}</p>
      <p class="kpi-value">${card.value}</p>
      <p class="kpi-trend">${card.trend}</p>
    </article>
  `).join('');
}

function renderCountryCard(countryData) {
  const languages = countryData.languages ? Object.values(countryData.languages).join(', ') : 'N/A';
  const dialCode = countryData.idd?.root && countryData.idd?.suffixes?.length
    ? `${countryData.idd.root}${countryData.idd.suffixes[0]}`
    : 'N/A';
  countryCard.className = 'glass-panel dash-card';
  countryCard.innerHTML = `
    <div class="card-head">
      <div>
        <p class="pill">Country</p>
        <h2>${countryData.name.common}</h2>
      </div>
      <img class="flag-badge" src="${countryData.flags?.png || ''}" alt="Flag of ${countryData.name.common}" />
    </div>
    <div class="info-list">
      <div class="info-row"><strong>Capital:</strong> ${countryData.capital?.[0] || 'N/A'}</div>
      <div class="info-row"><strong>Population:</strong> ${countryData.population.toLocaleString()}</div>
      <div class="info-row"><strong>Area:</strong> ${countryData.area ? `${countryData.area.toLocaleString()} km²` : 'N/A'}</div>
      <div class="info-row"><strong>Languages:</strong> ${languages}</div>
      <div class="info-row"><strong>Calling Code:</strong> ${dialCode}</div>
    </div>
  `;
}

function renderWeatherCard(weatherData) {
  const code = weatherData.current.weather_code;
  const icon = weatherIconMap[code] || '🌈';
  const condition = weatherData.current.weather_code !== undefined ? 'Current conditions' : 'Weather';
  weatherCard.className = 'glass-panel dash-card';
  weatherCard.innerHTML = `
    <div class="card-head">
      <div>
        <p class="pill">Weather</p>
        <h2>${weatherData.city || 'Weather Overview'}</h2>
      </div>
      <span class="mini-chip">Live</span>
    </div>
    <div class="weather-badge">
      <div class="weather-icon">${icon}</div>
      <div>
        <div class="weather-main">${weatherData.current.temperature_2m}°C</div>
        <div class="subtext">${condition}</div>
      </div>
    </div>
    <div class="weather-grid">
      <div class="weather-chip"><b>Wind</b><span>${weatherData.current.wind_speed_10m} km/h</span></div>
      <div class="weather-chip"><b>Humidity</b><span>${weatherData.current.relative_humidity_2m}%</span></div>
      <div class="weather-chip"><b>Feels like</b><span>${weatherData.current.apparent_temperature}°C</span></div>
      <div class="weather-chip"><b>Condition</b><span>Clear / varied skies</span></div>
    </div>
  `;
}

function renderDetailsCard(countryData) {
  const currency = countryData.currencies ? Object.values(countryData.currencies).map(c => c.name).join(', ') : 'N/A';
  const code = countryData.cca2 || 'N/A';
  detailsCard.className = 'glass-panel dash-card';
  detailsCard.innerHTML = `
    <div class="card-head">
      <div>
        <p class="pill">Country Details</p>
        <h2>Regional & Cultural Overview</h2>
      </div>
      <span class="mini-chip">Rest Countries</span>
    </div>
    <div class="detail-grid">
      <div class="detail-pill"><span>Region</span><strong>${countryData.region || 'N/A'}</strong></div>
      <div class="detail-pill"><span>Subregion</span><strong>${countryData.subregion || 'N/A'}</strong></div>
      <div class="detail-pill"><span>Languages</span><strong>${Object.values(countryData.languages || {}).join(', ') || 'N/A'}</strong></div>
      <div class="detail-pill"><span>Currency</span><strong>${currency}</strong></div>
      <div class="detail-pill"><span>Timezone</span><strong>${countryData.timezones?.join(', ') || 'N/A'}</strong></div>
      <div class="detail-pill"><span>Country Code</span><strong>${code}</strong></div>
    </div>
  `;
}


function initMap(lat, lng, name) {
  if (!map) {
    map = L.map('map', { zoomControl: true }).setView([lat, lng], 4);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  } else {
    map.setView([lat, lng], 4);
  }
  L.marker([lat, lng]).addTo(map).bindPopup(`<b>${name}</b>`).openPopup();
}

async function searchCountry() {
  const q = countryInput.value.trim() || 'India';
  setLoading(true);
  showSkeleton();

  try {
    const countryRes = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(q)}`);
    if (!countryRes.ok) throw new Error('Country not found');
    const [countryData] = await countryRes.json();
    const lat = countryData.latlng?.[0] ?? 0;
    const lng = countryData.latlng?.[1] ?? 0;

    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`);
    if (!weatherRes.ok) throw new Error('Weather unavailable');
    const weatherData = await weatherRes.json();
    weatherData.city = countryData.name.common;

    renderKpi(countryData, weatherData);
    renderCountryCard(countryData);
    renderWeatherCard(weatherData);
    renderDetailsCard(countryData);
    initMap(lat, lng, countryData.name.common);
  } catch (err) {
    showError('We could not fetch all the requested data. Please try another country or check the API availability.');
  } finally {
    setLoading(false);
  }
}

searchBtn.addEventListener('click', searchCountry);
countryInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') searchCountry();
});

showSkeleton();
searchCountry();
