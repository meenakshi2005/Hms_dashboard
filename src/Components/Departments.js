import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Departments() {
    const [departments, setDepartments] = useState([
        {
          id: 1,
          name: "Dentists",
          active: true,
          doctors: ["Dr. Smith", "Dr. John"],
        },
        {
          id: 2,
          name: "Neurology",
          active: false,
          doctors: ["Dr. Patel", "Dr. Ali"],
        },
        {
          id: 3,
          name: "Opthalmology",
          active: true,
          doctors: ["Dr. Meena", "Dr. Kapoor"],
        },
        {
          id: 4,
          name: "Orthopedics",
          active: false,
          doctors: ["Dr. Ray", "Dr. Sharma"],
        },
        {
          id: 5,
          name: "Cancer Department",
          active: true,
          doctors: ["Dr. Bose", "Dr. Thomas"],
        },
        {
          id: 6,
          name: "ENT Department",
          active: true,
          doctors: ["Dr. Sinha", "Dr. Zoya"],
        },
        {
            id: 6,
            name: "Neurologists",
            active: true,
          },
      ]);
      

  const handleEdit = (id) => {
    alert(`Redirect to edit page for department ID: ${id}`);
    // If you're using React Router, you could use: navigate(`/edit-department/${id}`)
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      const updated = departments.filter((dept) => dept.id !== id);
      setDepartments(updated);
    }
  };

  return (
    <div className="page-wrapper" style={{ width: "85vw" }}>
      <div className="content">
        <div className="row">
                 <div className="col-sm-4 col-3">
                   <h4 className="page-title">Departments</h4>
                 </div>
                 <div className="col-sm-8 col-9 text-right m-b-20">
                   <Link
                     to="/adddepartments"
                     className="btn btn-primary btn-rounded float-right"
                   >
                     <i className="fa fa-plus"></i> Add Departments
                   </Link>
                 </div>
               </div>

        <div className="row">
          <div className="col-md-12">
            <table className="table table-striped custom-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Department Name</th>
                  <th>Doctor Name</th>
                  <th>Status</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
  {departments.map((dept, index) => (
    <tr key={dept.id}>
      <td>{index + 1}</td>
      <td>{dept.name}</td>

      {/* Doctor names column */}
      <td>
        {dept.doctors && dept.doctors.length > 0
          ? dept.doctors.join(", ")
          : "No doctors"}
      </td>

      <td>
        <span
          className={`custom-badge ${
            dept.active ? "status-green" : "status-red"
          }`}
        >
          {dept.active ? "Active" : "Inactive"}
        </span>
      </td>

      <td className="text-right">
        <button
          className="btn btn-sm m-r-5"
          onClick={() => handleEdit(dept.id)}
        >
          <i
            className="fa fa-pencil"
            style={{ color: "#b8b8b8", fontSize: "16px" }}
          ></i>
        </button>
        <button
          className="btn btn-sm"
          onClick={() => handleDelete(dept.id)}
        >
          <i
            className="fa fa-trash"
            style={{ color: "red", fontSize: "16px" }}
          ></i>
        </button>
      </td>
    </tr>
  ))}
</tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
