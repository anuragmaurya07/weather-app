import { useContext, useEffect, useState } from "react";
import { CityContext } from "./weather-search";
import axios from "axios";

 export function WeatherDetails(){
    let context=useContext(CityContext)

    const[weatherData,setWeatherData]=useState({name:null,main:{temp:0},weather:[{description:null}]})

    function LoadWeatherData(){
        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${context}&appid=7f6b20db3656ae9f427a7e92159b48c9&units=metric`)
        .then(response=>{
            setWeatherData(response.data)
        })
    }
    useEffect(()=>{
        LoadWeatherData();

    },[context])

    return(
        <div className="container-fluid bg-light mt-5 text-center shadow shadow-lg p-4">
            <div>
                <h3>{weatherData.name}</h3>
            </div>
            <div>
                <div className="fs-1">{weatherData.main.temp}&deg;C</div>
                <div className="mt-2">{weatherData.weather[0].description}</div>
            </div>

        </div>
    )

}