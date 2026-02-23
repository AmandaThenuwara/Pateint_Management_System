# Patient Management System Backend

A Node.js backend system for managing patient data and appointments.

## Features

### Patient Data Management
- Store patient information (ID, name, NIC, age, address, case history)
- Automatic age calculation based on date of birth
- Address update functionality

### Appointment Management
- Create appointments with doctor availability check
- Check doctor availability
- Cancel appointments

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

Server runs on `http://localhost:3000`

## API Endpoints

### Patient Endpoints

#### Create Patient
- **POST** `/api/patients`
- Body:
```json
{
  "name": "John Doe",
  "nic": "123456789V",
  "dateOfBirth": "1990-05-15",
  "address": "123 Main St, City",
  "previousCaseHistory": ["Flu 2023", "Checkup 2024"]
}
```

#### Get All Patients
- **GET** `/api/patients`

#### Get Patient by ID
- **GET** `/api/patients/:id`

#### Update Patient Address
- **PUT** `/api/patients/:id/address`
- Body:
```json
{
  "address": "456 New St, City"
}
```

### Appointment Endpoints

#### Create Appointment
- **POST** `/api/appointments`
- Body:
```json
{
  "patientID": 1,
  "date": "2026-03-01",
  "time": "10:00 AM",
  "doctorName": "Dr. Smith"
}
```

#### Get All Appointments
- **GET** `/api/appointments`

#### Check Doctor Availability
- **GET** `/api/appointments/check-availability?doctorName=Dr. Smith&date=2026-03-01&time=10:00 AM`

#### Cancel Appointment
- **DELETE** `/api/appointments/:id`

## Testing with Postman

1. Start the server: `npm start`
2. Import the endpoints into Postman
3. Test each endpoint with the sample data provided above
