import React, { useEffect, useState } from "react";
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Add_Doctor, Cities, States } from "../Api/Data";
import axios from "axios";

export default function AddDoctor() {
  const [startDate, setStartDate] = useState(new Date());
  const [stateList, setStateList] = useState([]);
  const [citiesList, setCitiesList] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCities, setSelectedCities] = useState("");

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "",
    contact_number: "",
    description: "",
    email: "",
    address1: "",
    address2: "",
    password: "",
    role: "",
    city: "",
    state: "",
    joining_date: "1989-06-15",
    qualification: "",
    specialization_id: "",
    experience: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleDateChange = (date) => {
    console.log(date, "sdfadf");
    console.log(date.toISOString().split("T")[0], "sdfadf");

    setStartDate(date);
    setFormData({
      ...formData,
      date_of_birth: date.toISOString().split("T")[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await Add_Doctor(formData);
    console.log(data.data);
  };

  const getStateDataFun = async () => {
    const result = await States();
    setStateList(result.data);
    console.log(result.data);
  };

  const getCitiesDataFun = async (id) => {
    const result = await Cities(id);
    setCitiesList(result?.data);
    console.log(result);
  }; 

  useEffect(() => {
    getStateDataFun();
  }, []);


  const handleStateChange = async (e) => {
    const selectedStateId = e.target.value;
    setSelectedState(selectedStateId); // Store the selected state ID
    handleChange(e); // Update form data
    console.log(selectedStateId,"this is state")
    await getCitiesDataFun(selectedStateId); // Fetch cities for the selected state
  };


  return (
    <div className="main-wrapper" style={{ width: "100vw" }}>
      <div className="page-wrapper">
        <div className="content">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <h4 className="page-title">Add Doctor</h4>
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
                        required
                        value={formData.first_name}
                        onChange={handleChange}
                        name="first_name"
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>Last Name</label>
                      <input
                        className="form-control"
                        type="text"
                        value={formData.last_name}
                        onChange={handleChange}
                        name="last_name"
                      />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>
                        Role <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        required
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>Password</label>
                      <input
                        className="form-control"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>Qualification</label>
                      <input
                        className="form-control"
                        type="qualification"
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <div className="cal-icon form-control">
                        <DatePicker
                          selected={startDate}
                          onChange={handleDateChange}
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
                          />
                          Other
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="col-sm-12">
                    <div className="row">
                      <div className="col-sm-12">
                        <div className="form-group">
                          <label>Address1</label>
                          <input
                            className="form-control"
                            type="text"
                            name="address1"
                            value={formData.address1}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-sm-12">
                        <div className="form-group">
                          <label>Completed Address</label>
                          <input
                            className="form-control"
                            type="text"
                            name="address2"
                            value={formData.address2}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6 col-lg-3">
                        <div className="form-group">
                          <label>State</label>
                          <select
                            className="form-control select"
                            name="state"
                            value={formData.state}
                            onChange={handleStateChange}
                          >
                                <option value="">Select State</option>
                            {stateList.map((e) => (
                              <option key={e.state_id} value={e.state_id}>{e.state_name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6 col-lg-3">
                        <div className="form-group">
                          <label>City</label>
                          <select
                            className="form-control select"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                          >
                                <option value="">Select City</option>
                            {citiesList.map((e) => (
                              <option key={e.city_id} value={e.city_id}>{e.city_name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="col-sm-6 col-md-6 col-lg-3">
                        <div className="form-group">
                          <label>Joining Date</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.joining_date}
                            onChange={handleChange}
                            name="joining_date"
                          />
                        </div>
                      </div>
                      <div className="col-sm-6 col-md-6 col-lg-3">
                        <div className="form-group">
                          <label>Experience</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.experience}
                            onChange={handleChange}
                            name="experience"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        className="form-control"
                        type="text"
                        name="contact_number"
                        value={formData.contact_number}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="form-group">
                      <label>Specialization</label>
                      <select
                        className="form-control"
                        name="specialization_id"
                        value={formData.specialization_id}
                        onChange={handleChange}
                        style={{ height: "25px" }}
                      >
                        <option value="">Select</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label>Short Biography</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    cols="30"
                    value={formData.description}
                    onChange={handleChange}
                    name="description"
                  ></textarea>
                </div>

                <div className="m-t-20 text-center">
                  <button className="btn btn-primary submit-btn" type="submit">
                    Create Doctor
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
