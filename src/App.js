import React, { useState } from "react";
import axios from "axios";
import Weather from "./Weather";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "d01f1622d0adb5115833184adbdbc353";

  const getWeather = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeatherData(response.data);
    } catch (error) {
      alert("❌ City not found! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Dynamic Background Logic
  const getBackgroundClass = () => {
    if (!weatherData) {
      return "from-blue-500 to-indigo-700"; // default
    }
    const condition = weatherData.weather[0].main.toLowerCase();

    if (condition.includes("cloud")) return "from-gray-400 to-gray-700";
    if (condition.includes("rain")) return "from-blue-800 to-gray-900";
    if (condition.includes("clear")) return "from-sky-400 to-blue-600";
    if (condition.includes("sun")) return "from-yellow-400 to-orange-500";
    if (condition.includes("snow")) return "from-blue-200 to-white";

    return "from-blue-500 to-indigo-700"; // fallback
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1502082553048-f009c37129b9')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
          🌦 Weather Report
        </h1>

        {/* rest of code... */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter city name..."
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            onClick={getWeather}
            className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Search
          </button>
        </div>

        {loading && <p className="text-white mt-4">Loading...</p>}

        {weatherData && <Weather data={weatherData} />}
      </div>
    </div>
  );
}

export default App;
