import React, { useState } from "react";
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import "../assets/css/select2.min.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function Addappointment() {
  const [startDate, setStartDate] = useState(new Date());
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "Female",
    address: "",
    relation: "",
  });
  const handleDateChange = (date) => {
    setStartDate(date);
    setFormData({
      ...formData,
      date_of_birth: date.toISOString().split("T")[0],
    });
  };
  return (
    <div className="page-wrapper" style={{ width: "80vw" }}>
      <div className="content">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <h4 className="page-title">Add Appointment</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <form>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Appointment ID</label>
                    <input
                      className="form-control"
                      type="text"
                      value="APT-0001"
                      readOnly
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Patient Name</label>
                    <input className="form-control" type="text" name="Name" />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Department</label>
                    <div className="cal-icon">
                      <select
                        className=" form-control datetimepicker "
                        style={{ height: "25px" }}
                      >
                        <option selected>Department</option>
                        <option value="1">Doctor 1</option>
                        <option value="2">Doctor 2</option>
                        <option value="3">Doctor 3</option>
                        <option value="4">Doctor 4</option>
                        <option value="5">Doctor 5</option>
                        <option value="6">Doctor 6</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Doctor</label>
                    <div className="cal-icon">
                      <select
                        className=" form-control datetimepicker "
                        style={{ height: "25px" }}
                      >
                        <option selected>Specialization</option>
                        <option value="1">Doctor 1</option>
                        <option value="2">Doctor 2</option>
                        <option value="3">Doctor 3</option>
                        <option value="4">Doctor 4</option>
                        <option value="5">Doctor 5</option>
                        <option value="6">Doctor 6</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Date</label>
                    <div className="cal-icon form-control">
                      <DatePicker
                        selected={startDate}
                        onChange={handleDateChange}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Time</label>
                    <div className="time-icon">
                      <input
                        type="text"
                        className="form-control"
                        id="datetimepicker3"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Patient Email</label>
                    <input className="form-control" type="email" />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Patient Phone Number</label>
                    <input className="form-control" type="text" />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  cols="30"
                  rows="4"
                  className="form-control"
                ></textarea>
              </div>

              <div className="form-group">
                <label className="display-block">Appointment Status</label>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="status"
                    id="product_active"
                    value="option1"
                    defaultChecked
                  />
                  <label className="form-check-label" htmlFor="product_active">
                    Active
                  </label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="status"
                    id="product_inactive"
                    value="option2"
                  />
                  <label
                    className="form-check-label"
                    htmlFor="product_inactive"
                  >
                    Inactive
                  </label>
                </div>
              </div>

              <div className="m-t-20 text-center">
                <button className="btn btn-primary submit-btn">
                  Create Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
