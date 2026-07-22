// ============================================
// Weather Dashboard — hardcoded data, no API
// ============================================

// all temps stored in celsius, converted on render
const CITIES = [
  {
    name: 'Tokyo',
    country: 'Japan',
    temp: 24, feelsLike: 26, condition: 'Sunny',
    humidity: 58, wind: 12, icon: '☀️',
    forecast: [
      { day: 'Mon', icon: '☀️', high: 26, low: 18, cond: 'Sunny' },
      { day: 'Tue', icon: '⛅', high: 25, low: 17, cond: 'Partly Cloudy' },
      { day: 'Wed', icon: '🌧️', high: 22, low: 16, cond: 'Rain' },
      { day: 'Thu', icon: '⛅', high: 24, low: 17, cond: 'Partly Cloudy' },
      { day: 'Fri', icon: '☀️', high: 27, low: 19, cond: 'Sunny' }
    ]
  },
  {
    name: 'London',
    country: 'United Kingdom',
    temp: 13, feelsLike: 11, condition: 'Cloudy',
    humidity: 76, wind: 18, icon: '☁️',
    forecast: [
      { day: 'Mon', icon: '☁️', high: 14, low: 8, cond: 'Cloudy' },
      { day: 'Tue', icon: '🌧️', high: 12, low: 7, cond: 'Light Rain' },
      { day: 'Wed', icon: '🌧️', high: 11, low: 6, cond: 'Rain' },
      { day: 'Thu', icon: '⛅', high: 13, low: 8, cond: 'Partly Cloudy' },
      { day: 'Fri', icon: '☀️', high: 15, low: 9, cond: 'Sunny' }
    ]
  },
  {
    name: 'New York',
    country: 'United States',
    temp: 19, feelsLike: 18, condition: 'Partly Cloudy',
    humidity: 64, wind: 15, icon: '⛅',
    forecast: [
      { day: 'Mon', icon: '⛅', high: 20, low: 12, cond: 'Partly Cloudy' },
      { day: 'Tue', icon: '☀️', high: 23, low: 14, cond: 'Sunny' },
      { day: 'Wed', icon: '⛈️', high: 21, low: 15, cond: 'Thunderstorm' },
      { day: 'Thu', icon: '🌧️', high: 18, low: 13, cond: 'Rain' },
      { day: 'Fri', icon: '⛅', high: 19, low: 12, cond: 'Partly Cloudy' }
    ]
  },
  {
    name: 'Jakarta',
    country: 'Indonesia',
    temp: 31, feelsLike: 36, condition: 'Thunderstorm',
    humidity: 85, wind: 9, icon: '⛈️',
    forecast: [
      { day: 'Mon', icon: '⛈️', high: 32, low: 25, cond: 'Thunderstorm' },
      { day: 'Tue', icon: '🌧️', high: 31, low: 25, cond: 'Rain' },
      { day: 'Wed', icon: '⛅', high: 33, low: 26, cond: 'Partly Cloudy' },
      { day: 'Thu', icon: '☀️', high: 34, low: 27, cond: 'Sunny' },
      { day: 'Fri', icon: '⛈️', high: 31, low: 25, cond: 'Thunderstorm' }
    ]
  },
  {
    name: 'Sydney',
    country: 'Australia',
    temp: 17, feelsLike: 16, condition: 'Sunny',
    humidity: 60, wind: 22, icon: '☀️',
    forecast: [
      { day: 'Mon', icon: '☀️', high: 19, low: 11, cond: 'Sunny' },
      { day: 'Tue', icon: '☀️', high: 20, low: 12, cond: 'Sunny' },
      { day: 'Wed', icon: '⛅', high: 18, low: 11, cond: 'Partly Cloudy' },
      { day: 'Thu', icon: '🌧️', high: 16, low: 10, cond: 'Rain' },
      { day: 'Fri', icon: '⛅', high: 17, low: 11, cond: 'Partly Cloudy' }
    ]
  },
  {
    name: 'Paris',
    country: 'France',
    temp: 15, feelsLike: 14, condition: 'Rain',
    humidity: 72, wind: 14, icon: '🌧️',
    forecast: [
      { day: 'Mon', icon: '🌧️', high: 16, low: 9, cond: 'Rain' },
      { day: 'Tue', icon: '⛅', high: 18, low: 10, cond: 'Partly Cloudy' },
      { day: 'Wed', icon: '☀️', high: 20, low: 12, cond: 'Sunny' },
      { day: 'Thu', icon: '☀️', high: 21, low: 13, cond: 'Sunny' },
      { day: 'Fri', icon: '⛅', high: 19, low: 12, cond: 'Partly Cloudy' }
    ]
  },
  {
    name: 'Dubai',
    country: 'United Arab Emirates',
    temp: 38, feelsLike: 41, condition: 'Sunny',
    humidity: 45, wind: 16, icon: '☀️',
    forecast: [
      { day: 'Mon', icon: '☀️', high: 40, low: 30, cond: 'Sunny' },
      { day: 'Tue', icon: '☀️', high: 41, low: 31, cond: 'Sunny' },
      { day: 'Wed', icon: '☀️', high: 39, low: 29, cond: 'Sunny' },
      { day: 'Thu', icon: '⛅', high: 37, low: 28, cond: 'Partly Cloudy' },
      { day: 'Fri', icon: '☀️', high: 40, low: 30, cond: 'Sunny' }
    ]
  },
  {
    name: 'Singapore',
    country: 'Singapore',
    temp: 29, feelsLike: 33, condition: 'Partly Cloudy',
    humidity: 80, wind: 8, icon: '⛅',
    forecast: [
      { day: 'Mon', icon: '⛅', high: 30, low: 25, cond: 'Partly Cloudy' },
      { day: 'Tue', icon: '⛈️', high: 29, low: 25, cond: 'Thunderstorm' },
      { day: 'Wed', icon: '🌧️', high: 28, low: 24, cond: 'Rain' },
      { day: 'Thu', icon: '⛅', high: 31, low: 26, cond: 'Partly Cloudy' },
      { day: 'Fri', icon: '☀️', high: 32, low: 26, cond: 'Sunny' }
    ]
  }
];

const STORAGE_KEY = 'weather-recent-v1';

// ---- dom refs ----
const input = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const unitToggle = document.getElementById('unit-toggle');
const result = document.getElementById('result');
const skeleton = document.getElementById('skeleton');
const notFound = document.getElementById('not-found');
const recentWrap = document.getElementById('recent-wrap');
const recentList = document.getElementById('recent-list');

// 'C' or 'F'
let currentUnit = 'C';

// ============================================
// temperature conversion helpers
// ============================================
function toFahrenheit(c) {
  return Math.round(c * 9 / 5 + 32);
}

// format a celsius value according to current unit
function fmtTemp(c) {
  return currentUnit === 'C' ? Math.round(c) : toFahrenheit(c);
}

function unitSymbol() {
  return currentUnit === 'C' ? '°C' : '°F';
}

// ============================================
// city lookup — case-insensitive, trims spaces
// ============================================
function findCity(query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  // exact match first, then "starts with" fallback for partial typing
  return CITIES.find(c => c.name.toLowerCase() === q)
      || CITIES.find(c => c.name.toLowerCase().startsWith(q))
      || null;
}

// ============================================
// localStorage — recent searches
// ============================================
function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveRecent(cityName) {
  let recent = loadRecent();
  // dedupe + move to front
  recent = recent.filter(c => c.toLowerCase() !== cityName.toLowerCase());
  recent.unshift(cityName);
  if (recent.length > 6) recent.length = 6;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
}

function renderRecent() {
  const recent = loadRecent();
  if (recent.length === 0) {
    recentWrap.hidden = true;
    return;
  }
  recentWrap.hidden = false;
  recentList.innerHTML = recent.map(city =>
    `<span class="recent-chip" data-city="${city}">${city}</span>`
  ).join('');
}

// clicking a recent chip searches again
recentList.addEventListener('click', (e) => {
  const chip = e.target.closest('.recent-chip');
  if (!chip) return;
  input.value = chip.dataset.city;
  doSearch();
});

// ============================================
// rendering
// ============================================
function renderWeather(city) {
  const t = fmtTemp(city.temp);
  const feels = fmtTemp(city.feelsLike);

  const details = `
    <div class="detail-item">
      <span class="detail-label">Feels Like</span>
      <span class="detail-value">${feels}${unitSymbol()}</span>
    </div>
    <div class="detail-item">
      <span class="detail-label">Humidity</span>
      <span class="detail-value">${city.humidity}%</span>
    </div>
    <div class="detail-item">
      <span class="detail-label">Wind</span>
      <span class="detail-value">${city.wind} km/h</span>
    </div>
  `;

  const forecastHtml = city.forecast.map(f => `
    <div class="forecast-card">
      <div class="forecast-day">${f.day}</div>
      <div class="forecast-icon">${f.icon}</div>
      <div class="forecast-temp">${fmtTemp(f.high)}°</div>
      <div class="forecast-low">${fmtTemp(f.low)}°</div>
    </div>
  `).join('');

  result.innerHTML = `
    <div class="current-card">
      <div class="current-top">
        <div>
          <div class="city-name">${city.name}</div>
          <div class="city-sub">${city.country}</div>
          <div class="condition">${city.condition}</div>
        </div>
        <div class="temp-block">
          <span class="temp-icon">${city.icon}</span>
          <div>
            <span class="temp-value">${t}</span><span class="temp-unit">${unitSymbol()}</span>
          </div>
        </div>
      </div>
      <div class="details">${details}</div>
    </div>

    <div class="forecast-section">
      <div class="forecast-title">5-Day Forecast</div>
      <div class="forecast-grid">${forecastHtml}</div>
    </div>
  `;
}

function showNotFound() {
  result.innerHTML = '';
  notFound.hidden = false;
}

function hideAllStates() {
  skeleton.hidden = true;
  notFound.hidden = true;
  result.innerHTML = '';
}

// ============================================
// main search flow — fake latency w/ setTimeout
// ============================================
function doSearch() {
  const query = input.value;
  if (!query.trim()) {
    input.focus();
    return;
  }

  hideAllStates();
  skeleton.hidden = false;

  // fake loading delay so the skeleton is visible
  setTimeout(() => {
    skeleton.hidden = true;
    const city = findCity(query);

    if (!city) {
      showNotFound();
      return;
    }

    renderWeather(city);
    saveRecent(city.name);
    renderRecent();
  }, 500);
}

// ============================================
// unit toggle — re-render last result if any
// ============================================
unitToggle.addEventListener('click', () => {
  currentUnit = currentUnit === 'C' ? 'F' : 'C';
  unitToggle.textContent = '°' + currentUnit;

  // if there's a city currently shown, re-render with new unit
  const shown = result.querySelector('.city-name');
  if (shown) {
    const city = findCity(shown.textContent);
    if (city) renderWeather(city);
  }
});

// ---- events ----
searchBtn.addEventListener('click', doSearch);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doSearch();
});

// ---- init ----
renderRecent();
