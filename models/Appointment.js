class Appointment {
  constructor(appointmentID, patientID, date, time, doctorName) {
    this.appointmentID = appointmentID;
    this.patientID = patientID;
    this.date = date;
    this.time = time;
    this.doctorName = doctorName;
    this.status = 'scheduled';
  }

  cancel() {
    this.status = 'cancelled';
  }
}

module.exports = Appointment;
