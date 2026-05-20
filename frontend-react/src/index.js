import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Appointment from './pages/Appointment';
import MedicineHistory from './pages/MedicineHistory';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/history" element={<MedicineHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
