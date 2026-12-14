const apiKey = "2d4f9c5741a991cb1729aaf0ceafcc6a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

let card = document.querySelector(".card")
let temperature = document.querySelector(".temperature")
let city = document.querySelector(".city")
let humidity = document.querySelector(".humidity")
let wind = document.querySelector(".wind-speed")
let weatherIcon = document.querySelector(".weather-icon")
// input box
let inputBox = document.querySelector(".inputBox")
let searchBtn = document.querySelector(".searchBtn")

let humidityIcon = document.getElementById("humidity-icon")
let humidityLabel = document.getElementById("humidity-label")
let windIcon = document.getElementById("wind-icon")
let windLabel = document.getElementById("windSpeed-label")
let weatherCondition = document.getElementById("weather-condition")

let loader = document.querySelector(".loader")


async function checkWeather(cityName) {
    try {

        loader.style.display = "block";
        let response = await fetch(apiUrl + cityName + `&appid=${apiKey}`)
        if (!response.ok) {
            throw new Error("City not found")
        }
        let data = await response.json()
        loader.style.display = "none";
        console.log(data)

        inputBox.value = ""

        weatherCondition.textContent = data.weather[0].description
        temperature.textContent = data.main.temp + " °C"
        console.log(data.main.temp)
        city.textContent = data.name
        console.log(data.name)

        humidityIcon.src = "humidity.png"
        humidity.textContent = data.main.humidity + " %"
        humidityLabel.textContent = "Humidity"

        wind.textContent = data.wind.speed + " km/h"
        windIcon.src = "wind.png"
        windLabel.textContent = "wind Speed"
        console.log(data.weather[0].main)

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "clouds.png"
            card.style.background = "linear-gradient(135deg, #667db6, #0082c8)"
        }
        else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "clear.png"
            card.style.background = "linear-gradient(135deg, #f6d365, #fda085)";
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "rain.png";
            card.style.background = "linear-gradient(135deg, #4b6cb7, #182848)";
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "drizzle.png"
            card.style.background = "linear-gradient(135deg, #89f7fe, #66a6ff)";
        }
        else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "mist.png"
            card.style.background = "linear-gradient(135deg, #757f9a, #d7dde8)";
        }
        else if (data.weather[0].main == "Snow") {
            weatherIcon.src = "snow.png"
            card.style.background = "linear-gradient(135deg, #e6f7ff, #b8d8e8)";
        }
        else {
            weatherIcon.src = "clear.png"
            card.style.background = "linear-gradient(135deg, #f6d365, #fda085)";
        }
    } catch (error) {
        console.log(error.message)
        city.textContent = "City not found"
        weatherIcon.src = ""
        temperature.textContent = ""
        weatherCondition.textContent = ""
        humidity.textContent = ""
        wind.textContent = ""
        humidityLabel.textContent = ""
        windLabel.textContent = ""
        humidityIcon.src = ""
        windIcon.src = ""
        card.style.background = "linear-gradient(135deg, #87ceeb, #4facfe)";
        loader.style.display = "none";
    }
}

//debounce
function debounce(func, delay) {

    let timer;

    return function () {

        clearTimeout(timer);

        timer = setTimeout(() => {
            func();
        }, delay);
    };
}
const debouncedSearch = debounce(() => {
    checkWeather(inputBox.value);
}, 3000);
inputBox.addEventListener("input", debouncedSearch)




// function weatherFunc() {
//     checkWeather(inputBox.value)
//     card.style.background = "linear-gradient(135deg, #87ceeb, #4facfe);"
// }


//weather icon

//background color acc ro weather
//scroll

// clear
// cloud
// drizzle
// mist
// rain **
// snow
