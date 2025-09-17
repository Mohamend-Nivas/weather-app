import React from "react";

function Weather({ data }) {
  return (
    <div className="mt-8 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-6 text-center w-80">
      <h2 className="text-2xl font-bold mb-2">
        {data.name}, {data.sys.country}
      </h2>
      <p className="text-5xl font-extrabold text-blue-600 mb-4">
        {Math.round(data.main.temp)}°C
      </p>
      <p className="capitalize text-lg text-gray-700">
        {data.weather[0].description}
      </p>

      <div className="grid grid-cols-2 gap-4 mt-4 text-gray-700">
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="text-sm">💨 Wind</p>
          <p className="font-semibold">{data.wind.speed} m/s</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="text-sm">💧 Humidity</p>
          <p className="font-semibold">{data.main.humidity}%</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="text-sm">🌡 Min</p>
          <p className="font-semibold">{Math.round(data.main.temp_min)}°C</p>
        </div>
        <div className="bg-gray-100 p-3 rounded-lg">
          <p className="text-sm">🔥 Max</p>
          <p className="font-semibold">{Math.round(data.main.temp_max)}°C</p>
        </div>
      </div>
    </div>
  );
}

export default Weather;
