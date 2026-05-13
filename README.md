# Toyota Application - Client & Maintenance Management System

Application web de gestion des clients et historique d'entretiens pour l'agence Toyota.

## 📋 Fonctionnalités Implémentées

### Authentication & Security
✅ JWT Token-based authentication
✅ Refresh token mechanism  
✅ Password hashing with BCrypt
✅ Role-based access control (ADMIN / RECEPTIONNISTE)
✅ Protected endpoints

### Client Management
✅ Add, edit, delete clients
✅ Search clients by name, CIN, or phone
✅ Store: nom, prenom, CIN, email, telephone, adresse, dateInscription
✅ View complete client profile with associated vehicles

### Vehicle Management
✅ Associate multiple vehicles to a client
✅ Track mileage history
✅ Store: marque, modele, immatriculation, année, couleur, kilométrage
✅ Search by immatriculation, marque, modele
✅ Get vehicles for specific client

### Intervention Management
✅ Record interventions with date, type, description, cost
✅ Track intervention status (En attente, En cours, Complétée)
✅ Assign technician to intervention
✅ Search by type, status, date range
✅ Get recent interventions
✅ Printable intervention reports

### Dashboard & Analytics
✅ Total counts: clients, vehicles, interventions
✅ Monthly statistics: revenue, intervention count
✅ Charts: monthly interventions, revenue trends, status distribution
✅ Recent interventions list
✅ Real-time statistics

### Admin Features
✅ User management (create, update, delete users)
✅ Get all technicians (RECEPTIONNISTE role)
✅ Role assignment (ADMIN or RECEPTIONNISTE)
✅ Protected admin endpoints

### Input Validation
✅ Client-side validation (Angular)
✅ Server-side validation (Spring Validation)
✅ Custom validation messages
✅ Error handling with global exception handler

## 🏗️ Architecture

### Backend (Spring Boot 3)
```
src/main/java/com/toyota/backend/
├── controller/          # REST API endpoints
│   ├── AuthController
│   ├── ClientController
│   ├── VehiculeController
│   ├── InterventionController
│   ├── DashboardController
│   └── UserController
├── service/            # Business logic
│   ├── ClientService
│   ├── VehiculeService
│   ├── InterventionService
│   ├── DashboardService
│   └── UserService
├── entity/             # JPA entities
│   ├── Client
│   ├── Vehicule
│   ├── Intervention
│   ├── User
│   └── Role
├── repository/         # Data access layer
├── security/          # JWT and authentication
├── config/            # Application configuration
└── exception/         # Global exception handler
```

### Frontend (Angular 17+)
```
src/app/
├── services/
│   ├── auth.service.ts
│   ├── client.ts
│   ├── vehicule.ts
│   ├── intervention.ts
│   ├── dashboard.ts
│   └── user.service.ts
├── pages/
│   ├── login/
│   ├── dashboard/
│   ├── clients/
│   ├── vehicules/
│   └── interventions/
├── models/
│   ├── client.ts
│   ├── vehicule.ts
│   └── intervention.ts
├── guards/
│   ├── auth.guard.ts
│   └── role.guard.ts
└── interceptors/
    └── jwt.interceptor.ts
```

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8
- Maven

### Backend Setup

1. **Configure Database**
   ```properties
   # src/main/resources/application.properties
   spring.datasource.url=jdbc:mysql://localhost:3306/toyota_db
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

2. **Run SQL Script**
   ```bash
   mysql -u root -p < Script SQL.sql
   ```

3. **Build & Run**
   ```bash
   cd backend/backend
   mvn spring-boot:run
   ```

Backend will run on: `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd toyota-frontend
   npm install
   ```

2. **Run Development Server**
   ```bash
   ng serve --open
   ```

Frontend will run on: `http://localhost:4200`

## 📡 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - User logout

### Clients
- `GET /api/clients` - Get all clients
- `GET /api/clients/{id}` - Get client by ID
- `POST /api/clients` - Create client
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client
- `GET /api/clients/search?q=term` - Search clients
- `GET /api/clients/cin/{cin}` - Find by CIN
- `GET /api/clients/phone/{phone}` - Find by phone

### Vehicles
- `GET /api/vehicules` - Get all vehicles
- `GET /api/vehicules/{id}` - Get vehicle by ID
- `POST /api/vehicules` - Create vehicle
- `PUT /api/vehicules/{id}` - Update vehicle
- `DELETE /api/vehicules/{id}` - Delete vehicle
- `GET /api/vehicules/client/{clientId}` - Get vehicles by client
- `GET /api/vehicules/immatriculation/{immat}` - Find by immatriculation
- `GET /api/vehicules/search/marque?marque=term` - Search by brand

### Interventions
- `GET /api/interventions` - Get all interventions
- `GET /api/interventions/{id}` - Get intervention by ID
- `POST /api/interventions` - Create intervention
- `PUT /api/interventions/{id}` - Update intervention
- `DELETE /api/interventions/{id}` - Delete intervention
- `GET /api/interventions/vehicule/{vehiculeId}` - Get by vehicle
- `GET /api/interventions/type/{type}` - Get by type
- `GET /api/interventions/status/{status}` - Get by status
- `GET /api/interventions/daterange?startDate=...&endDate=...` - Date range
- `GET /api/interventions/stats/revenue` - Total revenue
- `GET /api/interventions/recent` - Recent interventions

### Dashboard
- `GET /api/dashboard` - Get general stats
- `GET /api/dashboard/stats/current-month` - Current month stats
- `GET /api/dashboard/recent-interventions` - Recent interventions
- `GET /api/dashboard/counts` - Entity counts

### Users (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user
- `GET /api/users/technicians` - Get all technicians
- `GET /api/users/admins` - Get all admins

## 🔐 Default Credentials

### Admin User
```
Username: admin
Password: admin123
Role: ADMIN
```

### Receptionist User
```
Username: receptionist
Password: recept123
Role: RECEPTIONNISTE
```

Create these users in the database or register them via the API.

## 🎨 UI/UX Features

- Responsive design (desktop & tablet)
- Material Design components
- Real-time search and filtering
- Data tables with pagination
- Form validations
- Error handling & notifications
- Dark mode toggle
- Navigation sidebar
- User profile menu
- Logout functionality

## 📊 Database Schema

### Tables
- `users` - User accounts
- `roles` - User roles
- `clients` - Customer information
- `vehicules` - Vehicle details
- `interventions` - Maintenance records
- `refresh_tokens` - JWT refresh tokens

## 🧪 Testing

### Backend Unit Tests
```bash
cd backend/backend
mvn test
```

### Frontend Unit Tests
```bash
cd toyota-frontend
ng test
```

## 📝 Validation Rules

### Client
- Nom: Required, string
- Prenom: Required, string
- CIN: Required, unique
- Telephone: Pattern (10-12 digits)
- Email: Valid email format
- Adresse: Optional

### Vehicle
- Marque: Required
- Modele: Required
- Immatriculation: Required, unique
- Année: 1900-2100
- Couleur: Optional
- Kilométrage: >= 0

### Intervention
- DateIntervention: Required
- TypeIntervention: Required
- Description: Required
- Cout: >= 0
- Statut: En attente | En cours | Complétée

## 🛡️ Security Features

1. **JWT Authentication**
   - Access token: 15 minutes
   - Refresh token: 7 days
   - Auto-refresh 5 minutes before expiration

2. **Password Security**
   - BCrypt hashing
   - Minimum 6 characters
   - Never stored in plain text

3. **Request Protection**
   - CORS enabled for localhost:4200
   - CSRF disabled for REST APIs
   - Stateless sessions

4. **Role-Based Access**
   - Route guards in Angular
   - Endpoint protection in Spring
   - Data filtering by role

## 📦 Dependencies

### Backend
- Spring Boot 3.2.5
- Spring Security
- Spring Data JPA
- JWT (jjwt 0.11.5)
- MySQL Connector
- Lombok
- Validation

### Frontend
- Angular 17+
- Angular Material
- Chart.js / ng2-charts
- RxJS
- TypeScript

## 🐛 Troubleshooting

### Connection Issues
- Verify MySQL is running
- Check database URL and credentials
- Ensure ports 8080 and 4200 are available

### CORS Errors
- Frontend must run on localhost:4200
- Backend has CORS enabled
- Check browser console for details

### JWT Errors
- Refresh the page to get new token
- Check token expiration time
- Verify JWT secret in application.properties

## 📞 Support

For issues or questions:
1. Check the documentation
2. Review error messages in browser/IDE console
3. Verify database setup
4. Check API endpoints with Postman

## 📄 License

Toyota Application - PFE 2024-2025

## 👨‍💻 Developer Notes

- Follow RESTful API conventions
- Use meaningful HTTP status codes
- Add validation at both layers
- Document new endpoints
- Test API with Postman before UI
- Keep frontend and backend in sync
