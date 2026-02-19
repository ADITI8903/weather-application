# Weather App (Full Stack Project)

This project is built using React / Next.js (Frontend), Node.js with Express (Backend), and MongoDB.
It shows weather information for multiple cities using a public weather API.

---

## How to Run the Project

### Backend Setup

1. Install Node.js and MongoDB
2. Open terminal
3. Go to backend folder:
   cd backend
4. Go to server folder:
   cd server
5. Install packages:
   npm install
6. Create .env file from .env.example
7. Add MongoDB URI and Weather API Key in .env file
8. Start backend server:
   npm run dev

If backend runs successfully, you will see:
Server running on port 5000

---

### Frontend Setup

1. Open new terminal
2. Go to frontend folder:
   cd weather-forecast
3. Install packages:
   npm install
4. Start frontend:
   npm start
5. Open browser:
   http://localhost:3000

If frontend runs successfully, you will see:
Compiled successfully!

---

## Features

- Add and remove cities
- Show temperature and weather condition
- Weather icon display
- Detailed city view:
  - Humidity
  - Wind speed
  - Sunrise and sunset time
- Auto update weather data every hour
- Responsive design

---

## API Endpoints

- GET /api/weather/:city
- POST /api/cities
- GET /api/cities
- DELETE /api/cities/:id

---



## Author

Developed by [Aditi Chand]
