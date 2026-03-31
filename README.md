# CareerFlow — Campus Placement Tracker & Resume Manager

A full-stack web application to manage campus placements: student registration, company listings, eligibility filtering, application tracking, and admin status management.

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Java 17, Spring Boot 3, Maven     |
| Frontend   | React 18, Axios, Bootstrap 5      |
| Database   | MySQL 8                           |
| Container  | Docker, Docker Compose            |

---

## Project Structure

```
CareerFlow/
├── backend/                  # Spring Boot application
│   ├── src/main/java/com/careerflow/
│   │   ├── model/            # JPA Entities + Enum
│   │   ├── repository/       # Spring Data JPA repos
│   │   ├── service/          # Business logic
│   │   ├── controller/       # REST controllers
│   │   ├── dto/              # Request DTOs
│   │   └── config/           # CORS config
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                 # React application
│   ├── src/
│   │   ├── api/              # Axios API calls
│   │   └── pages/            # React page components
│   ├── public/
│   ├── nginx.conf
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Running with Docker (Recommended)

### Prerequisites
- Docker Desktop installed and running

### Command
```bash
cd CareerFlow
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- MySQL: localhost:3306

### Stop
```bash
docker-compose down
# To also remove the database volume:
docker-compose down -v
```

---

## Running Manually (Without Docker)

### 1. MySQL
Create a database named `careerflow`:
```sql
CREATE DATABASE careerflow;
```

### 2. Backend (Spring Boot / STS)
```bash
cd CareerFlow/backend
mvn spring-boot:run
```
Or import into Spring Tool Suite and run as Spring Boot App.

Default DB config (override via env vars or edit `application.properties`):
- Host: localhost, Port: 3306, DB: careerflow, User: root, Password: root

### 3. Frontend (React)
```bash
cd CareerFlow/frontend
npm install
npm start
```
App opens at http://localhost:3000

---

## API Reference

### Students
| Method | Endpoint    | Description          |
|--------|-------------|----------------------|
| POST   | /students   | Register a student   |
| GET    | /students   | Get all students     |

### Companies
| Method | Endpoint                          | Description                    |
|--------|-----------------------------------|--------------------------------|
| POST   | /companies                        | Add a company                  |
| GET    | /companies                        | Get all companies              |
| GET    | /companies/eligible/{cgpa}/{branch} | Get eligible companies       |

### Applications
| Method | Endpoint                      | Description                    |
|--------|-------------------------------|--------------------------------|
| POST   | /applications                 | Apply to a company             |
| GET    | /applications/student/{id}    | Get student's applications     |
| GET    | /applications                 | Get all applications (admin)   |
| PUT    | /applications/{id}/status     | Update application status      |

---

## Postman Sample Requests

### 1. Register a Student
```
POST http://localhost:8080/students
Content-Type: application/json

{
  "name": "Rahul Sharma",
  "email": "rahul@college.edu",
  "cgpa": 8.5,
  "branch": "CSE",
  "resumeUrl": "https://drive.google.com/resume"
}
```

### 2. Add a Company
```
POST http://localhost:8080/companies
Content-Type: application/json

{
  "name": "Google",
  "role": "Software Engineer",
  "minCgpa": 7.5,
  "eligibleBranches": "CSE,IT,ECE"
}
```

### 3. Apply to a Company
```
POST http://localhost:8080/applications
Content-Type: application/json

{
  "studentId": 1,
  "companyId": 1
}
```

### 4. Update Application Status
```
PUT http://localhost:8080/applications/1/status
Content-Type: application/json

{
  "status": "APTITUDE_CLEARED"
}
```

Valid status values: `APPLIED`, `APTITUDE_CLEARED`, `TECHNICAL_CLEARED`, `HR_CLEARED`, `SELECTED`, `REJECTED`

---

## Environment Variables

### Backend
| Variable    | Default     | Description         |
|-------------|-------------|---------------------|
| DB_HOST     | localhost   | MySQL host          |
| DB_PORT     | 3306        | MySQL port          |
| DB_NAME     | careerflow  | Database name       |
| DB_USER     | root        | DB username         |
| DB_PASSWORD | root        | DB password         |

### Frontend
| Variable           | Default                  | Description      |
|--------------------|--------------------------|------------------|
| REACT_APP_API_URL  | http://localhost:8080    | Backend base URL |
