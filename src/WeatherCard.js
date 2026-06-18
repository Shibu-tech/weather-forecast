const WeatherCard = ({ weather }) => {
    const iconCode = weather.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    return (
        <div className="weather-card">
            <h2>{weather.name}</h2>
            <img src={iconUrl} alt="weather icon" />
            <h1>{weather.main.temp}°C</h1>
            <p>{weather.weather[0].description}</p>
            <div className="details">
                <p>Humidity:{weather.main.humidity}%</p>
                <p>Wind:{weather.wind.speed} km/h</p>
                <p>Feels like:{weather.main.feels_like}°C</p>
            </div>

        </div>
    );
}

export default WeatherCard;