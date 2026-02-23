class Patient {
  constructor(patientID, name, nic, dateOfBirth, address, previousCaseHistory = []) {
    this.patientID = patientID;
    this.name = name;
    this.nic = nic;
    this.dateOfBirth = new Date(dateOfBirth);
    this.address = address;
    this.previousCaseHistory = previousCaseHistory;
  }

  getAge() {
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  updateAddress(newAddress) {
    this.address = newAddress;
    return this.address;
  }
}

module.exports = Patient;
