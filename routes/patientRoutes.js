const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');

const patients = [];
let patientIDCounter = 1;

router.post('/', (req, res) => {
  const { name, nic, dateOfBirth, address, previousCaseHistory } = req.body;
  
  if (!name || !nic || !dateOfBirth || !address) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const patient = new Patient(patientIDCounter++, name, nic, dateOfBirth, address, previousCaseHistory);
  patients.push(patient);
  
  res.status(201).json({
    message: 'Patient created successfully',
    patient: {
      ...patient,
      age: patient.getAge()
    }
  });
});

router.get('/', (req, res) => {
  const patientsWithAge = patients.map(p => ({
    ...p,
    age: p.getAge()
  }));
  res.json(patientsWithAge);
});

router.get('/:id', (req, res) => {
  const patient = patients.find(p => p.patientID === parseInt(req.params.id));
  
  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }
  
  res.json({
    ...patient,
    age: patient.getAge()
  });
});

router.put('/:id/address', (req, res) => {
  const { address } = req.body;
  const patient = patients.find(p => p.patientID === parseInt(req.params.id));
  
  if (!patient) {
    return res.status(404).json({ error: 'Patient not found' });
  }
  
  if (!address) {
    return res.status(400).json({ error: 'Address is required' });
  }
  
  patient.updateAddress(address);
  
  res.json({
    message: 'Address updated successfully',
    patient: {
      ...patient,
      age: patient.getAge()
    }
  });
});

module.exports = router;
