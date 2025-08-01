async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "2125007968b409c6984592c8585c70c8"; // 👉 Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  const resultDiv = document.getElementById("weatherResult");

  if (data.cod === 200) {
    resultDiv.innerHTML = `
      <p><strong>${data.name}, ${data.sys.country}</strong></p>
      <p>Temperature: ${data.main.temp} °C</p>
      <p>Weather: ${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
    `;
  } else {
    resultDiv.innerHTML = `<p>City not found. Please try again.</p>`;
  }
}
