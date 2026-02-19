
// import './App.css';
// import { useEffect, useState } from "react";
// import axios from "axios";
// import CityCard from "./components/CityCard";
// import CityDetailModal from "./components/CityDetailModel";

// const API_BASE = "http://localhost:5000/api";

// function App() {
//   const [cities, setCities] = useState([]);
//   const [searchCity, setSearchCity] = useState("");
//   const [selectedCity, setSelectedCity] = useState(null);

//   const fetchCities = async () => {
//     const res = await axios.get(`${API_BASE}/cities`);
//     setCities(res.data.data);
//   };

//   useEffect(() => {
//     fetchCities();
//   }, []);

//   const addCity = async () => {
//     if (!searchCity) return;
//     await axios.post(`${API_BASE}/cities`, { name: searchCity });
//     setSearchCity("");
//     fetchCities();
//   };

//   const deleteCity = async (id) => {
//     await axios.delete(`${API_BASE}/cities/${id}`);
//     fetchCities();
//   };

//   const getWeather = async (cityName) => {
//     const res = await axios.get(`${API_BASE}/weather/${cityName}`);
//     setSelectedCity(res.data.data);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#0b1c2d] to-[#020617] text-white relative overflow-hidden">

//       {/* Animated Background Blur */}
//       <div className="absolute w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse top-10 left-10"></div>
//       <div className="absolute w-96 h-96 bg-cyan-400 opacity-20 rounded-full blur-3xl animate-pulse bottom-10 right-10"></div>

//       <div className="relative z-10 p-8">

//         <h1 className="text-5xl font-bold text-center mb-12 
//                        bg-gradient-to-r from-cyan-400 to-blue-500 
//                        bg-clip-text text-transparent drop-shadow-lg">
//           🌤 Weather Dashboard
//         </h1>

//         {/* Search */}
//         <div className="flex justify-center mb-12">
//           <div className="flex bg-white/10 backdrop-blur-lg 
//                           border border-cyan-400/30 
//                           p-3 rounded-xl shadow-xl">

//             <input
//               type="text"
//               placeholder="Search city..."
//               className="bg-transparent outline-none px-4 w-64 text-white placeholder-gray-400"
//               value={searchCity}
//               onChange={(e) => setSearchCity(e.target.value)}
//             />

//             <button
//               onClick={addCity}
//               className="bg-cyan-500 hover:bg-cyan-400 
//                          text-black font-semibold px-6 py-2 
//                          rounded-lg transition duration-300 
//                          shadow-[0_0_20px_rgba(34,211,238,0.7)]"
//             >
//               Add
//             </button>
//           </div>
//         </div>

//         {/* Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {cities.map((city) => (
//             <CityCard
//               key={city._id}
//               city={city}
//               onDelete={deleteCity}
//               onViewDetail={getWeather}
//             />
//           ))}
//         </div>

//         {selectedCity && (
//           <CityDetailModal
//             city={selectedCity}
//             onClose={() => setSelectedCity(null)}
//           />
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

import './App.css';
import { useEffect, useState } from "react";
import axios from "axios";
import CityCard from "./components/CityCard";
import CityDetailModal from "./components/CityDetailModel";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [cities, setCities] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success"); // success or error

  const fetchCities = async () => {
    try {
      const res = await axios.get(`${API_BASE}/cities`);
      setCities(res.data.data);
    } catch (err) {
      console.error("Fetch cities failed:", err);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const addCity = async () => {
    if (!searchCity) return;

    try {
      const res = await axios.post(`${API_BASE}/cities`, { name: searchCity });
      setSearchCity("");
      fetchCities();

      // Success toast
      setToastMessage(res.data.message || "City added successfully");
      setToastType("success");
      setTimeout(() => setToastMessage(""), 3000);

    } catch (error) {
      console.error(error.response?.data || error.message);

      // Error toast
      setToastMessage(error.response?.data?.message || "Something went wrong");
      setToastType("error");
      setTimeout(() => setToastMessage(""), 3000);
    }
  };

  const deleteCity = async (id) => {
    try {
      await axios.delete(`${API_BASE}/cities/${id}`);
      fetchCities();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const getWeather = async (cityName) => {
    try {
      const res = await axios.get(`${API_BASE}/weather/${cityName}`);
      setSelectedCity(res.data.data);
    } catch (err) {
      console.error("Weather fetch failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#0b1c2d] to-[#020617] text-white relative overflow-hidden">

      {/* Animated Background Blur */}
      <div className="absolute w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-cyan-400 opacity-20 rounded-full blur-3xl animate-pulse bottom-10 right-10"></div>

      <div className="relative z-10 p-8">

        <h1 className="text-5xl font-bold text-center mb-12 
                       bg-gradient-to-r from-cyan-400 to-blue-500 
                       bg-clip-text text-transparent drop-shadow-lg">
          🌤 Weather Dashboard
        </h1>

        {/* Search */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-white/10 backdrop-blur-lg 
                          border border-cyan-400/30 
                          p-3 rounded-xl shadow-xl">

            <input
              type="text"
              placeholder="Search city..."
              className="bg-transparent outline-none px-4 w-64 text-white placeholder-gray-400"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
            />

            <button
              onClick={addCity}
              className="bg-cyan-500 hover:bg-cyan-400 
                         text-black font-semibold px-6 py-2 
                         rounded-lg transition duration-300 
                         shadow-[0_0_20px_rgba(34,211,238,0.7)]"
            >
              Add
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className={`fixed top-5 right-5 px-4 py-2 rounded shadow-lg z-50
                          ${toastType === "success" ? "bg-green-500" : "bg-red-500"} 
                          animate-slideIn`}>
            {toastMessage}
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cities.map((city) => (
            <CityCard
              key={city._id}
              city={city}
              onDelete={deleteCity}
              onViewDetail={getWeather}
            />
          ))}
        </div>

        {selectedCity && (
          <CityDetailModal
            city={selectedCity}
            onClose={() => setSelectedCity(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
