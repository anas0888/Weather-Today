const searchForm = document.querySelector(".searchForm");
const searchBtn = document.querySelector(".searchBtn");
const weatherCard = document.querySelector(".weatherCard");
const cityName = document.querySelector(".city");
const weatherTemperature = document.querySelector(".temperature");
const weatherDescription = document.querySelector(".description");
const searchCity = document.querySelector(".searchCity");
const apiKey = "75b162da8f9146a493d60222261909";

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (searchCity.value.trim() === "") {
    console.error("please enter a city name");
  } else {
    const city = searchCity.value.trim();

    weatherData(city);
  }
});

function weatherData(city) {
  setLoading(true);

  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
  fetch(apiUrl)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      setLoading(false);

      if (data.error) {
        displayError();
        console.log("could not get data");
      } else {
        const errorExists = document.querySelector(".error");
        if (errorExists) {
          errorExists.remove();
        }

        cityName.textContent = data.location.name;

        weatherTemperature.textContent = data.current.temp_c;

        weatherDescription.textContent = data.current.condition.text;

        applyWeatherTheme(data.current);
      }
    })
    .catch((error) => {
      setLoading(false);
      console.error(error);
    });
}

function displayError() {
  const error = document.createElement("h2");
  error.classList.add("error");
  const errorExists = document.querySelector(".error");
  if (errorExists) {
  } else {
    error.textContent = "could not get the data";
    weatherCard.appendChild(error);
  }
}

/* ---------------------------------------------------------
   Weather presentation
   Keeps the search/fetch flow above intact; these helpers
   only update classes and data attributes used by the CSS.
   --------------------------------------------------------- */

function setLoading(isLoading) {
  weatherCard.classList.toggle("is-loading", isLoading);
}

function getWeatherTheme(conditionText = "") {
  const condition = conditionText.toLowerCase();

  if (condition.includes("thunder") || condition.includes("storm")) {
    return "thunder";
  }

  if (
    condition.includes("snow") ||
    condition.includes("sleet") ||
    condition.includes("blizzard") ||
    condition.includes("ice")
  ) {
    return "snow";
  }

  if (
    condition.includes("rain") ||
    condition.includes("drizzle") ||
    condition.includes("shower")
  ) {
    return "rain";
  }

  if (
    condition.includes("fog") ||
    condition.includes("mist") ||
    condition.includes("haze") ||
    condition.includes("smoke")
  ) {
    return "fog";
  }

  if (condition.includes("partly")) {
    return "partly";
  }

  if (condition.includes("overcast") || condition.includes("cloudy")) {
    return "cloudy";
  }

  return "clear";
}

function applyWeatherTheme(currentWeather) {
  const theme = getWeatherTheme(currentWeather?.condition?.text || "");
  const isNight =
    currentWeather?.is_day === 0 || currentWeather?.is_day === "0";

  document.body.dataset.weather = theme;
  document.body.dataset.night = isNight ? "true" : "false";

  // Restart the short readout animation every time new weather arrives.
  weatherCard.classList.remove("weather-updated");
  void weatherCard.offsetWidth;
  weatherCard.classList.add("weather-updated");
}
