const API_KEY = "6d6745319896e25e990e3ef9acceaeff";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const container = document.getElementById("cardsContainer");

// Buscar con botón
searchBtn.addEventListener("click", getWeather);

// Buscar con ENTER
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const city = cityInput.value.trim();

  if (!city) {
    alert("Escribe una ciudad");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
    );

    if (!res.ok) {
      throw new Error("Ciudad no encontrada");
    }

    const data = await res.json();

    createCard(data);
    cityInput.value = "";

  } catch (error) {
    alert(error.message);
  }
}

function createCard(data) {
  const col = document.createElement("div");
  col.className = "col-md-4";

  col.innerHTML = `
    <div class="card-neon">
      <span class="close-btn">&times;</span>

      <h3>${data.name}, ${data.sys.country}</h3>
      <h1>${Math.round(data.main.temp)}°C</h1>

      <p>${data.weather[0].description}</p>

      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" width="100">

    </div>
  `;

  // Botón cerrar
  col.querySelector(".close-btn").addEventListener("click", () => {
    col.remove();
  });

  container.appendChild(col);
}