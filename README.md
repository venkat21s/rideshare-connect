# Rideshare Platform

A full-stack web application connecting drivers and riders, built with Spring Boot and React.

## 📋 Project Overview

A complete rideshare ecosystem featuring dual authentication (Driver & Rider roles), real-time ride management, and secure booking functionality.

## 🛠️ Tech Stack

### Backend
- **Framework:** Spring Boot 4.0.3
- **Language:** Java 21
- **Database:** MySQL
- **ORM:** Spring Data JPA
- **Build Tool:** Maven

### Frontend
- **Framework:** React 19.2.4
- **Router:** React Router 6.30.3
- **Language:** JavaScript (ES6+)
- **Build:** React Scripts 5.0.1

## ✨ Key Features

- **User Authentication**
  - Registration and Login system
  - Dual role support: DRIVER and RIDER
  - Password management
  - Session persistence with localStorage

- **Driver Features**
  - Create and manage rides
  - Set routes and schedules
  - View ride bookings
  - Manage vehicle information

- **Rider Features**
  - Browse available rides
  - Book rides
  - View booking history
  - Search by routes

- **Additional Features**
  - Route management
  - Vehicle administration
  - Booking system with status tracking
  - Role-based access control (RBAC)
  - Responsive web interface

## 📁 Project Structure

```
rideshare/
├── src/main/java/com/rideshare/
│   ├── controller/          # REST API endpoints
│   ├── service/            # Business logic
│   ├── entity/             # JPA entities
│   ├── repository/         # Data access layer
│   ├── dto/                # Data transfer objects
│   └── config/             # Configuration classes
└── src/resources/          # Application properties

FRONTEND/rideshare-frontend/
├── src/
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── api.js             # API service
│   └── App.js             # Main app component
└── public/                # Static files
```

## 🚀 Getting Started

### Prerequisites
- Java 21
- Node.js 16+
- MySQL Server
- Maven

### Backend Setup

1. Configure database connection in `src/main/resources/application.properties`
2. Run database migrations
3. Build the project:
   ```bash
   cd rideshare
   mvn clean install
   ```
4. Start the application:
   ```bash
   mvn spring-boot:run
   ```
   Backend runs on: `http://localhost:8080`

### Frontend Setup

1. Install dependencies:
   ```bash
   cd FRONTEND/rideshare-frontend
   npm install
   ```
2. Start development server:
   ```bash
   npm start
   ```
   Frontend runs on: `http://localhost:3000`

## 🔐 API Endpoints

### User Management
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - User login
- `POST /api/user/change-password` - Change password

### Rides
- `GET /api/ride` - Get all rides
- `POST /api/ride/create` - Create new ride (Driver only)
- `GET /api/ride/{id}` - Get ride details

### Bookings
- `GET /api/booking` - Get user bookings
- `POST /api/booking/create` - Create booking (Rider only)
- `PUT /api/booking/{id}/status` - Update booking status

### Routes
- `GET /api/route` - Get all routes
- `POST /api/route/create` - Create route

### Vehicles
- `GET /api/vehicle` - Get vehicles
- `POST /api/vehicle/create` - Add vehicle (Driver only)

## 🧪 Testing

### Backend
```bash
cd rideshare
mvn test
```

### Frontend
```bash
cd FRONTEND/rideshare-frontend
npm test
```

## 📦 Building for Production

### Backend
```bash
cd rideshare
mvn clean package
```

### Frontend
```bash
cd FRONTEND/rideshare-frontend
npm run build
```
Production build located in `build/` directory.

## 🛠️ Development Notes

- Backend uses Spring Boot's auto-configuration
- Frontend uses React Router for navigation
- Role-based route protection implemented with custom RoleRoute component
- Exception handling centralized via GlobalExceptionHandler
- API calls managed through api.js service file

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Your Name / Development Team

## 📧 Contact

For questions or feedback, feel free to reach out.

---

Made with ❤️ using Spring Boot & React
