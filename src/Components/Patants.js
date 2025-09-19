import React, { useEffect, useState } from "react";
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import { All_patients } from "../Api/Data";
import { Link } from "react-router-dom";

export default function Patients() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchUserId();
  }, []);

  async function fetchUserId() {
    try {
      const res = await All_patients();
      console.log(res?.data, "data response");
      setData(res?.data || []);
    } catch (error) {
      console.error("Error fetching patient data:", error);
    }
  }

  const handleEdit = (id) => {
    alert(`Redirect to edit page for department ID: ${id}`);
    // If you're using React Router, you could use: navigate(`/edit-department/${id}`)
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      const updated = data.filter((patient) => patient.id !== id);
      setData(updated);
    }
  };

  return (
    <div className="page-wrapper" style={{ width: "84vw" }}>
      <div className="content">
        <div className="row">
          <div className="col-sm-4 col-3">
            <h4 className="page-title">Patients</h4>
          </div>
          <div className="col-sm-8 col-9 text-right m-b-20">
            <Link
              to="/addpatients"
              className="btn btn-primary btn-rounded float-right"
            >
              <i className="fa fa-plus"></i> Add Patient
            </Link>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive">
              <table className="table table-border table-striped custom-table datatable mb-0">
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Date of Birth</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((patient) => (
                    <tr key={patient.id}>
                      <td>
                        <img
                          width="28"
                          height="28"
                          src="images/user.jpg"
                          className="rounded-circle m-r-5"
                          alt=""
                        />{" "}
                        {patient.first_name}
                      </td>
                      <td>{patient.last_name}</td>
                      <td>{patient.date_of_birth.slice(0, 10)}</td>
                      <td>{patient.gender}</td>
                      <td>{patient.contact_number}</td>
                      <td>{patient.email}</td>
                      <td>{patient.address1}</td>
                      <td className="text-right">
                        <button
                          className="btn btn-sm m-r-5"
                          onClick={() => handleEdit(patient.id)}
                        >
                          <i
                            className="fa fa-pencil"
                            style={{ color: "#b8b8b8", fontSize: "16px" }}
                          ></i>
                        </button>
                        <button
                          className="btn btn-sm"
                          onClick={() => handleDelete(patient.id)}
                        >
                          <i
                            className="fa fa-trash"
                            style={{ color: "red", fontSize: "16px" }}
                          ></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {data.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center">
                        No patients found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
