// Today Variables
const todayName = document.getElementById("today_date_day_name");
const todayNumber = document.getElementById("today_date_day_number");
const todayMonth = document.getElementById("today_date_month");
const todayLocation = document.getElementById("today_location");
const todayTemp = document.getElementById("today_temp");
const todayConditionImg = document.getElementById("today_condition_img");
const todayConditionText = document.getElementById("today-condition-text");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windDirection = document.getElementById("wind_direction");

// Next Data

let nextDay = document.getElementsByClassName("next_day_name");
let nextMaxTemp = document.getElementsByClassName("next_max_temp");
let nextMinTemp = document.getElementsByClassName("next_min_temp");
let nextConditionImg = document.getElementsByClassName("next_condition_img");
let nextConditionText = document.getElementsByClassName("next_condition_text");

// Search Input

let searchInput = document.getElementById("search");

// fetch Api Data

async function getWeatherData(cityName) {
  let weatherResponse = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=cafcfc06202d4b88838165643250207&q=${cityName}&days=3`
  );
  let weatherData = await weatherResponse.json();
  return weatherData;
}

// display Today Data
function displayTodayData(data) {
  let todayDate = new Date();
  todayName.innerHTML = todayDate.toLocaleDateString("EN-US", {
    weekday: "long",
  });
  todayNumber.innerHTML = todayDate.getDate();
  todayMonth.innerHTML = todayDate.toLocaleDateString("EN-US", {
    month: "long",
  });
  todayLocation.innerHTML = data.location.name;
  todayTemp.innerHTML = data.current.temp_c;
  todayConditionImg.setAttribute("src", data.current.condition.icon);
  todayConditionText.innerHTML = data.current.condition.text;
  humidity.innerHTML = data.current.humidity + " %";
  wind.innerHTML = data.current.wind_kph + " Km/h";
  windDirection.innerHTML = data.current.wind_dir;
}
// display Naxt Days Data
function displayNextData(data) {
  let forecastData = data.forecast.forecastday;

  for (let i = 0; i < 2; i++) {
    let nextDate = new Date(forecastData[i + 1].date);
    nextDay[i].innerHTML = nextDate.toLocaleDateString("EN-US", {
      weekday: "long",
    });
    nextMaxTemp[i].innerHTML = forecastData[i + 1].day.maxtemp_c;
    nextMinTemp[i].innerHTML = forecastData[i + 1].day.mintemp_c;
    nextConditionImg[i].setAttribute(
      "src",
      forecastData[i + 1].day.condition.icon
    );
    nextConditionText[i].innerHTML = forecastData[i + 1].day.condition.text;
  }
}
// Start App

async function startApp(city = "cairo") {
  let weatherData = await getWeatherData(city);
  if (!weatherData.error) {
    displayTodayData(weatherData);
    displayNextData(weatherData);
  }
}

startApp();

// Search Input

searchInput.addEventListener("input", function () {
  startApp(searchInput.value);
});
