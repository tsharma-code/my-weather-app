 async function getWeather() {
      const city = document.getElementById("cityInput").value.trim();
      const apiKey = "7db5fabdde27d825a058ed1b218f6d20"; 

      if (!city) {
        document.getElementById("weatherResult").innerText = "Please enter a city name.";
        return;
      }

      try {
        const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`);         // Convert city to lat/lon

        const geoData = await geoRes.json();

        if (!geoData.length) {
          document.getElementById("weatherResult").innerText = "City not found.";
          return;
        }

        const { lat, lon } = geoData[0];
        console.log("geoData" , geoData);

        const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);          // Get weather

        const weatherData = await weatherRes.json();

        const temp = weatherData.main.temp;
        const weather = weatherData.weather[0].description;

        document.getElementById("weatherResult").innerText = 
          `Temperature in ${city}: ${temp}°C (${weather})`;
          console.log("weatherData", weatherData);

      } catch (error) {
        console.error(error);
        document.getElementById("weatherResult").innerText = "Failed to fetch weather data.";
      }
    }