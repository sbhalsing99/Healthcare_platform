import React, { useState } from 'react';
import axios from 'axios';

function Appointment() {

  const [form, setForm] = useState({
    patientName:'',
    doctorName:'',
    appointmentDate:''
  });

  const submitData = async () => {
    await axios.post('http://localhost:8080/api/appointments', form);
    alert('Appointment Booked');
  };

  return (
    <div style={{padding:'30px'}}>
      <h2>Book Appointment</h2>

      <input
        placeholder="Patient Name"
        onChange={(e)=>setForm({...form, patientName:e.target.value})}
      /><br/><br/>

      <input
        placeholder="Doctor Name"
        onChange={(e)=>setForm({...form, doctorName:e.target.value})}
      /><br/><br/>

      <input
        type="date"
        onChange={(e)=>setForm({...form, appointmentDate:e.target.value})}
      /><br/><br/>

      <button onClick={submitData}>Submit</button>
    </div>
  );
}

export default Appointment;
