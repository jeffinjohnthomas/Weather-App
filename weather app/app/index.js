//weather app

const weatherForm=document.querySelector(".weatherForm")
const cityInput=document.querySelector(".cityInput")
const card=document.querySelector(".card")
const apiKey="8e144b1b6654de410694cb486a333ff2"

weatherForm.addEventListener("submit",async event =>{

    event.preventDefault();
    const city=cityInput.value;

    if(city){
        try{
            const weatherData =await getWeatherData(city);
            displayWeatherInfo(weatherData);

        }
        catch(error){
            console.error(error);
            displayError(error);
        }

    }
    else{
        displayError("Please enter a city name");
    }

});
async function getWeatherData(city){
    const apiUrl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
    const response = await fetch(apiUrl);
    
    if(!response.ok){
        throw new Error("Failed to fetch weather data");
    }
    return await response.json();


};
function displayWeatherInfo(data){
   const {name:city,
    main:{temp,humidity},
    weather:[{description,id}]}=data;

    card.textContent="";
    card.style.display="flex";

    const cityDisplay=document.createElement("h1");
    const tempDisplay =document.createElement("p");
    const humidityDisplay=document.createElement("p");
    const descDisplay=document.createElement("p");
    const weatherEmoji=document.createElement("p");


    cityDisplay.textContent = city;
    tempDisplay.textContent =`${((temp - 273.15) * (9/5) + 32).toFixed(1)}°F`;
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    weatherEmoji.classList.add("weatherEmoji");
    
  card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(weatherEmoji);

    

}
function getWeatherEmoji(weather){
    if(weather >= 200 && weather < 300){
        return "⛈️";
    }
    if(weather >= 300 && weather < 400){
        return "🌧️";
    }
    if(weather >= 500 && weather < 600){
        return "🌧️";
    }
    if(weather >= 600 && weather < 700){
        return "❄️";
    }
    if(weather >= 700 && weather < 800){
        return "🌫️";
    }
    if(weather === 800){
        return "☀️";
    }
    if(weather > 800){
        return "☁️";
   
    }
}
function displayError(message){
    const errorDisplay =document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent="";
    card.style.display="flex";
    card.appendChild(errorDisplay);

}