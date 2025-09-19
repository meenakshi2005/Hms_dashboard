import React, { useState } from "react";
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Add_Patient } from "../Api/Data";

export default function Addpatients() {
  const [startDate, setStartDate] = useState(null);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "Female",
    address: "",
    relation: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleDateChange = (date) => {
    setStartDate(date);
    setFormData({
      ...formData,
      date_of_birth: date.toISOString().split("T")[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await Add_Patient(formData);
    console.log(data.data);
  };

  return (
    <div>
      <div className="main-wrapper" style={{ width: "100vw" }}>
        <div className="page-wrapper">
          <div className="content">
            <div className="row">
              <div className="col-lg-8 offset-lg-2">
                <h4 className="page-title">Add Patient</h4>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-8 offset-lg-2">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-group">
                        <label>
                          First Name <span className="text-danger">*</span>
                        </label>
                        <input
                          className="form-control"
                          type="text"
                          name="first_name"
                          value={formData.first_name}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <label>Last Name</label>
                        <input
                          className="form-control"
                          type="text"
                          name="last_name"
                          value={formData.last_name}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="form-group">
                        <label>Date of Birth</label>
                        <div className="cal-icon">
                          <DatePicker
                            selected={startDate}
                            onChange={handleDateChange}
                            placeholderText="mm/dd/yyyy"
                            className="form-control"
                            onKeyDown={(e) => e.preventDefault()} 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <div className="form-group gender-select">
                        <label className="gen-label">Gender:</label>
                        <div className="form-check-inline">
                          <label className="form-check-label">
                            <input
                              type="radio"
                              name="gender"
                              className="form-check-input"
                              value="Male"
                              onChange={handleChange}
                              checked={formData.gender === "Male"}
                            />
                            Male
                          </label>
                        </div>
                        <div className="form-check-inline">
                          <label className="form-check-label">
                            <input
                              type="radio"
                              name="gender"
                              className="form-check-input"
                              value="Female"
                              onChange={handleChange}
                              checked={formData.gender === "Female"}
                            />
                            Female
                          </label>
                        </div>
                        <div className="form-check-inline">
                          <label className="form-check-label">
                            <input
                              type="radio"
                              name="gender"
                              className="form-check-input"
                              value="Other"
                              onChange={handleChange}
                              checked={formData.gender === "Other"}
                            />
                            Other
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-6 col-md-6 col-lg-3">
                      <div className="form-group">
                        <label>Relation</label>
                        <select
                          className="form-control select"
                          name="relation"
                          value={formData.relation}
                          onChange={handleChange}
                        >
                          <option value="">Select Relation</option>
                          <option value="Father">Father</option>
                          <option value="Mother">Mother</option>
                          <option value="Brother">Brother</option>
                        </select>
                      </div>
                    </div>

                    <div className="col-sm-12">
                      <div className="form-group">
                        <label>Address</label>
                        <textarea
                          className="form-control"
                          rows="3"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                        ></textarea>
                      </div>
                    </div>
                  </div>
                  <div className="m-t-20 text-center">
                    <button
                      className="btn btn-primary submit-btn"
                      type="submit"
                    >
                      Add Patient
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
