// // import axios from "axios";
// // import { useEffect, useState } from "react";

// // const API_BASE = "http://localhost:5000/api";

// // const weatherIcons = {
// //   Clear: "☀️",
// //   Clouds: "☁️",
// //   Rain: "🌧️",
// //   Snow: "❄️",
// //   Thunderstorm: "⛈️",
// //   Drizzle: "🌦️",
// //   Mist: "🌫️",
// // };

// // function CityCard({ city, onDelete, onViewDetail }) {
// //   const [weather, setWeather] = useState(null);

// //   useEffect(() => {
// //     fetchWeather();
// //   }, []);

// //   const fetchWeather = async () => {
// //     const res = await axios.get(`${API_BASE}/weather/${city.name}`);
// //     setWeather(res.data.data);
// //   };

// //   return (
// //     <div className="bg-white shadow rounded p-4 text-center">
// //       <h2 className="text-xl font-semibold">{city.name}</h2>

// //       {weather && (
// //         <>
// //           <div className="text-4xl mt-2">
// //             {weatherIcons[weather.condition] || "🌤"}
// //           </div>
// //           <p className="text-lg">{weather.temperature}°C</p>
// //           <p className="text-gray-600">{weather.condition}</p>
// //         </>
// //       )}

// //       <div className="flex justify-center gap-2 mt-4">
// //         <button
// //           onClick={() => onViewDetail(city.name)}
// //           className="bg-green-500 text-white px-3 py-1 rounded"
// //         >
// //           Details
// //         </button>

// //         <button
// //           onClick={() => onDelete(city._id)}
// //           className="bg-red-500 text-white px-3 py-1 rounded"
// //         >
// //           Remove
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // export default CityCard;


// import axios from "axios";
// import { useEffect, useState } from "react";

// const API_BASE = "http://localhost:5000/api";

// const weatherIcons = {
//   Clear: "☀️",
//   Clouds: "☁️",
//   Rain: "🌧️",
//   Snow: "❄️",
//   Thunderstorm: "⛈️",
//   Drizzle: "🌦️",
//   Mist: "🌫️",
// };

// function CityCard({ city, onDelete, onViewDetail }) {
//   const [weather, setWeather] = useState(null);

//   useEffect(() => {
//     fetchWeather();
//   }, []);

//   const fetchWeather = async () => {
//     const res = await axios.get(`${API_BASE}/weather/${city.name}`);
//     setWeather(res.data.data);
//   };

//   return (
//     <div className="bg-white/10 backdrop-blur-lg 
//                     border border-white/20 
//                     rounded-2xl p-6 text-center 
//                     shadow-lg hover:scale-105 
//                     transition duration-300">

//       <h2 className="text-2xl font-semibold mb-4">
//         {city.name}
//       </h2>

//       {weather && (
//         <>
//           <div className="text-5xl mb-2 animate-bounce">
//             {weatherIcons[weather.condition] || "🌤"}
//           </div>

//           <p className="text-xl font-bold">
//             {weather.temperature}°C
//           </p>

//           <p className="text-gray-300">
//             {weather.condition}
//           </p>
//         </>
//       )}

//       <div className="flex justify-center gap-3 mt-6">
//         <button
//           onClick={() => onViewDetail(city.name)}
//           className="bg-green-500 hover:bg-green-400 
//                      px-4 py-2 rounded-lg 
//                      transition shadow-lg"
//         >
//           Details
//         </button>

//         <button
//           onClick={() => onDelete(city._id)}
//           className="bg-red-500 hover:bg-red-400 
//                      px-4 py-2 rounded-lg 
//                      transition shadow-lg"
//         >
//           Remove
//         </button>
//       </div>
//     </div>
//   );
// }

// export default CityCard;
import axios from "axios";
import { useEffect, useState, useCallback } from "react";

const API_BASE = "http://localhost:5000/api";

const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Snow: "❄️",
  Thunderstorm: "⛈️",
  Drizzle: "🌦️",
  Mist: "🌫️",
};

function CityCard({ city, onDelete, onViewDetail }) {
  const [weather, setWeather] = useState(null);

  // Wrap fetchWeather in useCallback to stabilize the reference
  const fetchWeather = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/weather/${city.name}`);
      setWeather(res.data.data);
    } catch (err) {
      console.error("Weather fetch failed:", err);
    }
  }, [city.name]); // only changes if city.name changes

  // Now safe to include fetchWeather in useEffect dependencies
  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  return (
    <div className="bg-white/10 backdrop-blur-lg 
                    border border-white/20 
                    rounded-2xl p-6 text-center 
                    shadow-lg hover:scale-105 
                    transition duration-300">

      <h2 className="text-2xl font-semibold mb-4">
        {city.name}
      </h2>

      {weather && (
        <>
          <div className="text-5xl mb-2 animate-bounce">
            {weatherIcons[weather.condition] || "🌤"}
          </div>

          <p className="text-xl font-bold">
            {weather.temperature}°C
          </p>

          <p className="text-gray-300">
            {weather.condition}
          </p>
        </>
      )}

      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => onViewDetail(city.name)}
          className="bg-green-500 hover:bg-green-400 
                     px-4 py-2 rounded-lg 
                     transition shadow-lg"
        >
          Details
        </button>

        <button
          onClick={() => onDelete(city._id)}
          className="bg-red-500 hover:bg-red-400 
                     px-4 py-2 rounded-lg 
                     transition shadow-lg"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CityCard;
