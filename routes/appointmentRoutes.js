const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

const appointments = [];
let appointmentIDCounter = 1;

router.post('/', (req, res) => {
  const { patientID, date, time, doctorName } = req.body;
  
  if (!patientID || !date || !time || !doctorName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const isAvailable = checkDoctorAvailability(doctorName, date, time);
  
  if (!isAvailable) {
    return res.status(409).json({ 
      error: 'Doctor is not available at the requested time',
      available: false
    });
  }

  const appointment = new Appointment(appointmentIDCounter++, patientID, date, time, doctorName);
  appointments.push(appointment);
  
  res.status(201).json({
    message: 'Appointment created successfully',
    appointment
  });
});

router.get('/', (req, res) => {
  res.json(appointments);
});

router.get('/check-availability', (req, res) => {
  const { doctorName, date, time } = req.query;
  
  if (!doctorName || !date || !time) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  const isAvailable = checkDoctorAvailability(doctorName, date, time);
  
  res.json({
    doctorName,
    date,
    time,
    available: isAvailable
  });
});

router.delete('/:id', (req, res) => {
  const appointmentID = parseInt(req.params.id);
  const appointment = appointments.find(a => a.appointmentID === appointmentID);
  
  if (!appointment) {
    return res.status(404).json({ error: 'Appointment not found' });
  }
  
  if (appointment.status === 'cancelled') {
    return res.status(400).json({ error: 'Appointment is already cancelled' });
  }
  
  appointment.cancel();
  
  res.json({
    message: 'Appointment cancelled successfully',
    appointment
  });
});

function checkDoctorAvailability(doctorName, date, time) {
  const existingAppointment = appointments.find(
    a => a.doctorName === doctorName && 
         a.date === date && 
         a.time === time && 
         a.status === 'scheduled'
  );
  
  return !existingAppointment;
}

module.exports = router;
