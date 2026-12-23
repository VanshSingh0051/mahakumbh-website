// weather.js
document.addEventListener("DOMContentLoaded", function () {
  const weatherBox = document.createElement("div");
  weatherBox.className = "weather-widget";
  document.body.appendChild(weatherBox);

  const apiKey = "96cfc0cbbe5c5ea447629d639b7c8f0f";
  const lat = 25.4358;
  const lon = 81.8463;
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(async (res) => {
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(`${res.status} ${res.statusText}: ${msg}`);
      }
      return res.json();
    })
    .then((data) => {
      const { temp } = data.main;
      const condition = data.weather[0].main;
      const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      weatherBox.innerHTML = `
        <div class="weather-container">
          <img src="${icon}" alt="${condition}">
          <div class="weather-info">
            <h4>Prayagraj</h4>
            <p>${Math.round(temp)}°C | ${condition}</p>
          </div>
        </div>
      `;
    })
    .catch((err) => {
      console.error("Weather API error:", err);
      weatherBox.innerHTML = `<p>⚠️ Unable to load weather data</p>`;
    });
});
