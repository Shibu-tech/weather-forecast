import Navbar from "./Navbar";
import { useState } from "react";
import WeatherCard from "./WeatherCard";
import axios from "axios";
import Forecast from "./Forecast";
const API_KEY = process.env.REACT_APP_API_KEY;
console.log(API_KEY)

function App() {
  const [city, setCity] = useState("");
  const [weather,setWeather] = useState(null);
  const [isLoading,setIsLoading] = useState(false);
  const [error,setError] = useState("");
  const [forecast,setForecast] = useState([]);
  const [darkMode,setDarkMode] = useState(false);

  const getWeather = async () => {
    if (city === "") return;
    setIsLoading(true);
    setError("");
    try {
      const currentWeather = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

      )
      const forecastWeather = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`)
      setWeather(currentWeather.data);
      setCity("");
      setForecast(
        forecastWeather.data.list.filter(
          item=>item.dt_txt.includes("12:00:00")
        )
      );
    } catch (error) {
      console.log(error.response)
      setWeather(null);
      setForecast([])
      setError("Please enter a valid city");
    }
    setIsLoading(false);
  }
  return (
    
    <div className={`App  ${darkMode ? "dark":""}`} >
      <Navbar />
      <button className="theme-btn" onClick={()=>setDarkMode(!darkMode)}>{darkMode ? "Light mode" : "Dark mode"}</button>
      <div className="inputs">
        <input type="text" placeholder="Search city" value={city} onChange={(e) => setCity(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){
          getWeather()
        }}}/>
        <button onClick={getWeather}>Search</button>

      </div>
      <div>
        {isLoading && <div className="loader"></div>}
        {error && <p>{error}</p>}
      </div>
      <div>
        {weather && <WeatherCard weather={weather} />}
      </div>
      <div>
        {forecast.length>0 && <Forecast forecast={forecast}/>}
      </div>
      <footer>Made with React JS</footer>
    </div>
    
  );
}

export default App;
