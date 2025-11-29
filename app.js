const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const apiKey = "2eee9fb1311bf8024911d3b607523ee9";

rl.question("Enter the name of a country: ", async (countryName) => {
  try {
    const countryRes = await fetch(`https://restcountries.com/v3.1/name/${countryName.trim()}`);
    
    if (!countryRes.ok) {
        throw new Error(`Country Error: ${countryRes.statusText}`);
    }

    const countryData = await countryRes.json();
    const capital = countryData[0].capital ? countryData[0].capital[0] : null;

    if (!capital) throw new Error("No capital found for this country");

    const [lat, lon] = countryData[0].latlng;

    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${apiKey}&units=metric`
    );

    if (!weatherRes.ok) {
        const errorData = await weatherRes.json();
        throw new Error(`Weather Error: ${errorData.message}`);
    }

    const weatherData = await weatherRes.json();
    const temperature = weatherData.main.temp;

    console.log(`\nWeather info for ${countryName} (Capital: ${capital}):`);
    console.log(`Temperature: ${temperature}°C`);
    console.log(`Latitude: ${lat}`);
    console.log(`Longitude: ${lon}`);

  } catch (error) {
    console.log(`Error: ${error.message}`);
  } finally {
    rl.close();
  }
});