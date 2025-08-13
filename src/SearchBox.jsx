import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    let getWeather = async() =>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
    
            let result = {
                 cityName: jsonResponse.name,
                 feelsLike: jsonResponse.main.feels_like,
                 humidity: jsonResponse.main.humidity,
                temp: jsonResponse.main.temp,
                tempMax: jsonResponse.main.temp_max,
                tempMin: jsonResponse.main.temp_min,
                description: jsonResponse.weather[0].description,

             }
        
            console.log(result);
            return result;
        }catch(err){
            throw err;
        }
        
    }

    let handleInputChange = (event) =>{
        setCity(event.target.value);
    }

    let handleSubmit = async (event) =>{
        try{
            event.preventDefault();
            console.log(city);
            setCity("");
            let newResult = await getWeather();
            updateInfo(newResult);
        }catch(err){
            setError(true);
        }
        
       
    }
    return(
        <div>
            <h4>Search Box</h4>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="city name" variant="outlined" required value={city} onChange={handleInputChange}/>
                {error && <p style={{color: "red"}}>No such place exists!</p>}
                <br /><br />
                <Button variant="contained" type='submit'>Search</Button>
            </form>
        </div>
    )
}