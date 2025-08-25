//  https://api.openweathermap.org/data/2.5/weather?q=Hodal&appid=421316fa177f5b964c936e23a8448940&units=metric

let city = document.querySelector("#city");
let search = document.querySelector("#srch");
let output1 = document.querySelector(".o2");
let output2 = document.querySelector(".output");

let val = city.value;

async function fetchWeather(val){
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${val}&appid=421316fa177f5b964c936e23a8448940&units=metric`);
    let result = await response.json();
    console.log(result);
    if(result.message == "city not found" || val == ""){
        output1.innerHTML = "<h2> City Not Found! Input a Valid City.</h2>";
    }
    else{
        changer(result);
        output2.style.display = "flex";

    }
};

search.addEventListener("click", ()=>{
    val = city.value;

    output2.style.display = "none";

    // Remove the appended element
// document.getElementById('child').remove();

    document.querySelector(".loader").style.display = "block";

    setTimeout(()=>{
        document.querySelector(".loader").style.display = "none";
        
        fetchWeather(val);
    }, 2000)

});

function changer(result){
    let tempC = document.querySelector(".temperature");
    let t_City = document.querySelector(".temp_city");
    let wind = document.querySelector(".hawa");
    let pressure = document.querySelector(".pressure");
    let humidity = document.querySelector(".humidity");
    let feels = document.querySelector(".Feels");
    let sea = document.querySelector(".sea");
    let clouds = document.querySelector("#broken-c");

    tempC.innerHTML = `${result.main.temp} deg Celcious`;
    t_City.innerHTML = `${result.name}`;
    wind.innerHTML = `${result.wind.speed}`;
    pressure.innerHTML = `${result.main.pressure} hPa`;
    humidity.innerHTML = `${result.main.humidity}`;
    feels.innerHTML = `${result.main.feels_like} deg`;
    sea.innerHTML = `${result.main.sea_level}`;
    clouds.innerText = `${result.weather[0].description}`;
}

async function fetchWeatherByLATLONG(lat, long){
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${long}&appid=421316fa177f5b964c936e23a8448940&units=metric`);
    let result = await response.json();
    console.log(result);
    changer(result);
    output2.style.display = "flex";
}

let currLocation = document.querySelector(".currentLocation");

currLocation.addEventListener("click", ()=>{
    // getting current latitude and longitudes

    navigator.geolocation.getCurrentPosition((position)=>{
        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;
        let speed = position.coords.speed;
        console.log(latitude, longitude, speed);

        output2.style.display = "none";

    // Remove the appended element
// document.getElementById('child').remove();

    document.querySelector(".loader").style.display = "block";

    setTimeout(()=>{
        document.querySelector(".loader").style.display = "none";
        
        fetchWeatherByLATLONG(latitude, longitude);
    }, 2000)

    })
})



// Ripple Effect Code

function createRipple(event) {
      const button = event.currentTarget;

      const ripple = document.createElement("span");
      ripple.classList.add("ripple");

      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - 50; // 50 = half of ripple size
      const y = event.clientY - rect.top - 50;

      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      button.appendChild(ripple);

      ripple.addEventListener("animationend", () => {
        ripple.remove();
      });
    }