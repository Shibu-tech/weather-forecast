const Forecast = ({forecast}) => {
    return ( 
        <div className="forecast-container">
            {forecast.map((day,index)=>(
                <div className="forecast-card" key={index}>
                    <p>
                        {new Date(day.dt_txt).toLocaleDateString("en-US",{weekday:"short"})}
                    </p>
                    <img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} alt="Weather icon" />
                    <h3>{day.main.temp}°C</h3>
                </div>
            ))}
        </div>
     );
}
 
export default Forecast;