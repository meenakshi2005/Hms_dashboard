import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import Wrapper from "./Components/Wrapper";
import Doctors from "./Components/Docters";
import AddDoctor from "./Components/AddDoctor";
import Patients from "./Components/Patants";
import Addpatients from "./Components/Addpatients";
import Addappointment from "./Components/Addappointment";
import Appointments from "./Components/Appointments";
import Departments from "./Components/Departments";
import AddDepartment from "./Components/AddDepartment";
import Schedule from "./Components/Schedule";
import Addschedule from "./Components/Addschedule";
import Chat from "./Components/Chat";
import Default from "./Components/Default";
// import Login from "./Components/Login";



function App() {
  return (
    <BrowserRouter>
      <div className="flex-1 flex ">
        <Navbar/>
          <Sidebar />
        <div style={{ width: "70%" }}>
          <Routes>
            <Route path="/" element={<Wrapper />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/addDoctor" element={<AddDoctor />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/adddepartments" element={<AddDepartment />} />
            <Route path="/addpatients" element={<Addpatients />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/addappointment" element={<Addappointment />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/addschedule" element={<Addschedule />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/default" element={<Default />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
