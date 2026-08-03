const apiKey ="e99b2886efaccba878ffe5e79ee1c345"

const weatherDataEle = document.querySelector(".weather-data")
const cityNameEle = document.querySelector("#city")
const formEle = document.querySelector("form")
const imgIcon = document.querySelector(".icon")
formEle.addEventListener("submit",(e)=>{
    e.preventDefault()
   // console.log(cityNameEle.value);
   const cityValue = cityNameEle.value
     getWeatherData(cityValue)
})

async function getWeatherData(cityValue){
    try{
   const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`)
   if(!response.ok){
    throw new console.error("Network response not okay");
    
   }
   const data = await response.json()
   
  const temprature = Math.floor(data.main.temp)
  const description = data.weather[0].description 
  const icon = data.weather[0].icon
  const details = [
    `Feels Like: ${Math.floor(data.main.feels_like)}`,
    `Humidity: ${data.main.humidity}%`,
    `Wind Speed: ${data.wind.speed}m/s`
  ]
  weatherDataEle.querySelector(".temp").
  textContent = `${temprature}`
  weatherDataEle.querySelector(".desc").
  textContent = `${description}`
  imgIcon.innerHTML = `<img src="http://openweathermap.org/img/wn/${icon}.png"alt="">`
  weatherDataEle.querySelector(".details").innerHTML = details.map((detail)=>{
    return `<div>${detail}</div>`;
  }).join("");

    
  
  
}catch(err){

}
}