import { useEffect, useState } from "react";
import Input from "./components/Input";
import Weather from "./components/Weather";
import convertToFlag from "./components/convertToFlag";
import usePrevState from "./hooks/usePrevState";
import useLocalStorageState from "./hooks/useLocalStorageState";

const App = () => {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useLocalStorageState({}, "weather");
  const [isLoading, setIsLoading] = useState(false);
  const [displayLocation, setDisplayLocation] = useLocalStorageState(
    "",
    "loction"
  );
  const prevLocation = usePrevState(location);

  const handleInputChange = (e) => {
    setLocation(e.target.value);
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setIsLoading(true);
        // 1) Getting geolocation data
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${location}`
        );
        const geoData = await geoRes.json();

        if (!geoData.results) throw new Error("Location not found");

        const { latitude, longitude, timezone, name, country_code } =
          geoData.results.at(0);
        setDisplayLocation(`${name} ${convertToFlag(country_code)}`);

        // 2) Getting actual weather
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`
        );
        const weatherData = await weatherRes.json();
        setWeather(weatherData.daily);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    if (prevLocation !== location) {
      const clearing = setTimeout(() => {
        if (location) {
          fetchWeather();
        }
      }, 2000);

      return () => {
        clearTimeout(clearing);
      };
    }
  }, [location, prevLocation, setDisplayLocation, setWeather]);

  return (
    <div className="app">
      <h1>Classy Weather</h1>
      <Input location={location} handleInputChange={handleInputChange} />

      {isLoading && <p className="loader">Loading...</p>}

      {weather.weathercode && (
        <Weather weather={weather} location={displayLocation} />
      )}
    </div>
  );
};

export default App;
