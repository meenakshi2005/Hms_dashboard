import React, { useEffect, useState } from 'react';
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import "../assets/css/font-awesome.min.css";
import { Doctor_Profile } from "../Api/Data";
import { Link } from 'react-router-dom';

export default function Doctors() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchUserId();
  }, []);

  async function fetchUserId() {
    try {
      const res = await Doctor_Profile();
      console.log(res?.data, "data response");
      setData(res?.data || []);
    } catch (error) {
      console.error("Error fetching Doctor data:", error);
    }
  }

  return (
    <div className="page-wrapper" style={{ width: '80vw' }}>
      <div className="content">
        <div className="row">
          <div className="col-sm-4 col-3">
            <h4 className="page-title">Doctors</h4>
          </div>
          <div className="col-sm-8 col-9 text-right m-b-20">
            <Link to="/addDoctor" className="btn btn-primary btn-rounded float-right">
              <i className="fa fa-plus"></i> Add Doctor
            </Link>
          </div>
        </div>

        <div className="row doctor-grid">
          {data.map((doctor, index) => (
            <div key={index} className="col-md-4 col-sm-4 col-lg-3">
              <Link
                className="p-3"
                to="/doctorprofile"
                state={{ data: doctor }} // Pass the correct data here
              >
                <div className="profile-widget">
                  <div className="doctor-img">
                    <a className="avatar" href="profile.html">
                      <img
                        src="images/doctor-thumb-03.jpg"
                        alt="Doctor"
                      />
                    </a>
                  </div>
                  <div className="dropdown profile-action">
                    <a
                      href="#"
                      className="action-icon dropdown-toggle"
                      data-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <i className="fa fa-ellipsis-v"></i>
                    </a>
                    <div className="dropdown-menu dropdown-menu-right">
                      <a className="dropdown-item" href="edit-doctor.html">
                        <i className="fa fa-pencil m-r-5"></i> Edit
                      </a>
                      <a
                        className="dropdown-item"
                        href="#"
                        data-toggle="modal"
                        data-target="#delete_doctor"
                      >
                        <i className="fa fa-trash-o m-r-5"></i> Delete
                      </a>
                    </div>
                  </div>
                  <h4 className="doctor-name text-ellipsis">
                    <a href="profile.html"> {doctor.fullname}</a>
                  </h4>
                  <div className="doc-prof"> {doctor.specialization}</div>
                  <div className="user-country">
                    {/* <i className="fa fa-map-marker"></i> */}
                     {doctor.email}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
