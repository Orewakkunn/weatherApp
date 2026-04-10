let inputClass=document.querySelector('.input-class');
let searchButton=document.querySelector('.search-button');
let resultClass=document.querySelector('.result-div');
let apiKey="adecb15d16bc394ba5ea327f7318d7fc";
let toggleButton=document.querySelector('.toggle-button');
let divTemp=document.createElement("div");

//localstorage get
let storedCityName=localStorage.getItem("cityName");

function errorMsgFunc(error){
    let errorMsg=document.createElement("div");
    errorMsg.textContent=error;
    resultClass.innerHTML="";
    resultClass.appendChild(errorMsg);
    inputClass.value="";
}

//when enter is pressed
inputClass.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        searchButton.click();
    }
})

//toggle button
let isCelsius=true;
let rawResultTemp;//result temp is here 200 kelvin;
toggleButton.addEventListener("click",()=>{
    isCelsius=!isCelsius;
    let toggleTemp;
    if(isCelsius===true){
        toggleTemp=((rawResultTemp)-273.15).toFixed(2) + "°C";
        toggleButton.textContent="Switch to °F";
            
    }else{
        toggleTemp=((rawResultTemp-273.15) * 9/5 + 32).toFixed(2)+"°F";
        toggleButton.textContent="Switch to °C";
    };
    divTemp.textContent=toggleTemp;
})

searchButton.addEventListener("click",(e)=>{
    let inputClassValue=inputClass.value;
    // if (inputClassValue.trim() ==="") {
    //     inputClass.value="";
    //     return
    // };
    let inputClassResult=`https://api.openweathermap.org/data/2.5/weather?q=${inputClassValue}&appid=${apiKey}`;
    //fetch → get raw response → convert to JSON →
    //use the data
    fetch(inputClassResult)
    .then(response=>response.json())
    .then(data=>{
        //error handling
        if(data.cod=="404"){
            errorMsgFunc("enter a valid city name");
            return
        }
        if(data.cod=="400"){
            errorMsgFunc("City name cannot be empty");
            return
        }
        resultClass.innerHTML="";
        
        //for toggle button
        rawResultTemp=data.main.temp;

        //variable create
        
        let resultCity=data.name;   
        
        let resultTemp;
        let resultSpeed=data.wind.speed;
        let resultHumidity=data.main.humidity;
        let resultDescription=data.weather[0].description;
        let resultImgCode=data.weather[0].icon;

        if(isCelsius===true){
            resultTemp=((data.main.temp)-273.15).toFixed(2) + "°C";
          
        }else{
            resultTemp=((data.main.temp - 273.15) * 9/5 + 32).toFixed(2) +  " " + "F";
        };
        

        //element create
        let mainDiv=document.createElement("div");
        let divCity=document.createElement("div");
        let divDetails=document.createElement("div");
        let spanSpeed=document.createElement("span");
        let spanHumidity=document.createElement("span");
        let divDescription=document.createElement("div");
        let imgIcon=document.createElement("img");

        //textput
        divCity.textContent=resultCity ;
        divTemp.textContent=resultTemp;
        
        // template literal
        spanSpeed.textContent=`${resultSpeed}m/s`; 
        spanHumidity.textContent=resultHumidity + "%";
        divDescription.textContent=resultDescription;
        //imgage src has this
        imgIcon.src=`https://openweathermap.org/img/wn/${resultImgCode}@2x.png`;

        //adding class(add before appeding)
        mainDiv.classList.add("weather-card");
        divCity.classList.add("div-city");
        divTemp.classList.add("div-temp");
        divDetails.classList.add("div-details");
        spanSpeed.classList.add("span-speed");
        spanHumidity.classList.add("span-humidity");
        divDescription.classList.add("div-description"); 
        imgIcon.classList.add("image-class");

        //append
        mainDiv.appendChild(divCity);
        mainDiv.appendChild(divTemp);
        divDetails.appendChild(spanSpeed);
        divDetails.appendChild(spanHumidity);
        divDetails.appendChild(imgIcon);
        divDetails.appendChild(divDescription);
        mainDiv.appendChild(divDetails);
        resultClass.appendChild(mainDiv);
        inputClass.value="";

        localStorage.setItem("cityName", resultCity);
        
        
    })
    //.catch() only handles network errors (the fetch itself failed completely) when net off.
    .catch(error=>{
        errorMsgFunc("Something went wrong.Check your connection");
        return
    })
  
});

//localStorage is giving the result
if(storedCityName){
    inputClass.value = storedCityName;
    searchButton.click();
};
