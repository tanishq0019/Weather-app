const apiKey = "45a19ff9532f52b90dbabd33e8863a2b".trim();
let input = document.querySelector("input");
let btn = document.querySelector("button");
let city_name = document.querySelector(".city_name");
let city_temp = document.querySelector(".city_temp");
let city_humidity = document.querySelector(".city_humidity");
let city_windspeed = document.querySelector(".city_windspeed");
checkWeather = async (city) => {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    try {
        const result = await fetch(url);
        const data = await result.json();
        if (data.cod === "404") {
            alert("pls enter a valid city name!!!");
            return;
        }
        city_name.innerHTML =data.name
        city_temp.innerHTML = "temperature: "+data.main.temp;
        city_humidity.innerHTML = "Humidity: "+data.main.humidity
        city_windspeed.innerHTML = "Wind-Speed: "+ data.wind.speed
    } catch (error) {
        console.log("Error fetching data:", error);
    }
}
btn.addEventListener("click", () => {
    checkWeather(input.value)
    input.value=""
})