const findInput = document.querySelector('#findInput');
const todayContainer = document.querySelector('.today-forecast');
const forecastContainer = document.querySelector('.forecast-container');

const API_KEY = 'e8831d17497444bbb5b162818250511';
const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];


async function getWeather(city = "Cairo") {
  
    const response = await fetch(`${BASE_URL}?key=${API_KEY}&q=${city}&days=3`);
    const data = await response.json();

    if (data.error) {
      todayContainer.innerHTML = `<p class="text-danger text-center mt-3">City not found!</p>`;
      forecastContainer.innerHTML = `<p class="text-danger text-center mt-3">City not found!</p>`;
      return;
    }
    displayToday(data);
    displayNextDays(data);
  
}


findInput.addEventListener('input', function () {
  const find = findInput.value.trim();
  if (find.length >= 2) { 
    getWeather(find);
  }
});


function displayToday(data) {
  const today = data.forecast.forecastday[0];
  const date = new Date(today.date);

  const todayHTML = `
      <div class="forecast-header d-flex align-items-center justify-content-between">
          <div class="day">${days[date.getDay()]}</div>
          <div class="date">${date.getDate()} ${monthNames[date.getMonth()]}</div>
      </div>
      <div class="forecast-content container" id="current">
          <div class="location">${data.location.name}</div>
          <div class="degree d-flex">
              <div class="num">${today.day.maxtemp_c}<sup>o</sup>C</div>
              <div class="forecast-icon">
                  <img src="https:${today.day.condition.icon}" alt="">
              </div>
          </div>
          <div class="custom">${today.day.condition.text}</div>
          <span>
              <img src="images/icon-umberella.png" alt="">
              ${today.day.avghumidity}%
          </span>
          <span>
              <img src="images/icon-wind.png" alt="">
              ${today.day.maxwind_kph} km/h
          </span>
          <span>
              <img src="images/icon-compass.png" alt="">
              ${data.current.wind_dir}
          </span>
      </div>
  `;
  todayContainer.innerHTML = todayHTML;
}


function displayNextDays(data) {
  let forecastHTML = "";
  const forecastDays = data.forecast.forecastday;

  for (let i = 1; i < forecastDays.length; i++) {
    const day = forecastDays[i];
    const date = new Date(day.date);

    forecastHTML += `
      <div class="forecast col-md-4 text-center">
          <div class="forecast-header">
              <div class="day">${days[date.getDay()]}</div>
          </div>
          <div class="forecast-content">
              <div class="forecast-icon">
                  <img src="https:${day.day.condition.icon}" class="mt-5" alt="" width="64">
              </div>
              <div class="degree">${day.day.maxtemp_c}<sup>o</sup>C</div>
              <small>${day.day.mintemp_c}<sup>o</sup></small>
              <div class="custom">${day.day.condition.text}</div>
          </div>
      </div>
    `;
  }

 
  forecastContainer.innerHTML = todayContainer.outerHTML + forecastHTML;
}


window.addEventListener("load", () => {
  getWeather("Cairo");
});
