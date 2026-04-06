let inputClass=document.querySelector('.input-class');
let searchButton=document.querySelector('.search-button');
let resultClass=document.querySelector('.result-div');
let apiKey="adecb15d16bc394ba5ea327f7318d7fc";

searchButton.addEventListener("click",(e)=>{
    let inputClassValue=inputClass.value;
    let inputClassResult=`https://api.openweathermap.org/data/2.5/weather?q=${inputClassValue}&appid=${apiKey}`;
    //fetch → get raw response → convert to JSON →
    //use the data
    fetch(inputClassResult)
    .then(response=>response.json())
    .then(data=>{
        console.log(data);
        let resultCity=data.name
        let resultTemp=((data.main.temp)-273.15).toFixed(2);
        //element create
        let mainDiv=document.createElement("div");
        let divCity=document.createElement("div");
        let divTemp=document.createElement("div");
        //textput
        divCity.textContent=resultCity;
        divTemp.textContent=resultTemp;
        //append
        mainDiv.appendChild(divCity);
        mainDiv.appendChild(divTemp);
        resultClass.appendChild(mainDiv);     
    })
    
});
