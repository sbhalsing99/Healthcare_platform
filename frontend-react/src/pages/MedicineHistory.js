import React from 'react';

function MedicineHistory() {

  const medicines = [
    {name:'Paracetamol', dosage:'500mg'},
    {name:'Amoxicillin', dosage:'250mg'}
  ];

  return (
    <div style={{padding:'30px'}}>
      <h2>Medicine History</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Dosage</th>
          </tr>
        </thead>

        <tbody>
          {
            medicines.map((m,index)=>(
              <tr key={index}>
                <td>{m.name}</td>
                <td>{m.dosage}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

export default MedicineHistory;
