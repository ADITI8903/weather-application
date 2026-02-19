// function CityDetailModal({ city, onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
//       <div className="bg-white p-6 rounded w-80">
//         <h2 className="text-xl font-bold mb-4">Details</h2>

//         <p><b>Temperature:</b> {city.temperature}°C</p>
//         <p><b>Condition:</b> {city.condition}</p>
//         <p><b>Humidity:</b> {city.humidity}%</p>
//         <p><b>Wind Speed:</b> {city.windSpeed} m/s</p>
//         <p><b>Sunrise:</b> {city.sunrise}</p>
//         <p><b>Sunset:</b> {city.sunset}</p>

//         <button
//           onClick={onClose}
//           className="mt-4 bg-blue-500 text-white px-4 py-2 rounded w-full"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

// export default CityDetailModal;

function CityDetailModal({ city, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm 
                    flex justify-center items-center z-50 
                    animate-fadeIn">

      <div className="bg-[#0f172a] border border-cyan-400/30 
                      p-8 rounded-2xl w-96 text-white 
                      shadow-2xl transform animate-scaleIn">

        <h2 className="text-2xl font-bold mb-6 text-center">
          🌤 {city.name} Details
        </h2>

        <div className="space-y-2 text-gray-300">
          <p><b>Temperature:</b> {city.temperature}°C</p>
          <p><b>Condition:</b> {city.condition}</p>
          <p><b>Humidity:</b> {city.humidity}%</p>
          <p><b>Wind Speed:</b> {city.windSpeed} m/s</p>
          <p><b>Sunrise:</b> {city.sunrise}</p>
          <p><b>Sunset:</b> {city.sunset}</p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-cyan-500 
                     hover:bg-cyan-400 
                     text-black font-semibold 
                     py-2 rounded-lg 
                     shadow-lg transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default CityDetailModal;
