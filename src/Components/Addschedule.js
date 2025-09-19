import { useEffect } from 'react';
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";

export default function AddSchedule() {
  // // Initialize state for form data
  // const [formData, setFormData] = useState({
  //   doctorName: '',
  //   availableDays: '',
  //   startTime: '',
  //   endTime: '',
  //   message: '',
  //   scheduleStatus: 'Active',
  // });

  // // Handle input change
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData({
  //     ...formData,
  //     [name]: value,
  //   });
  // };

  // // Handle form submit
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log(formData);
  //   // Add your form submission logic here
  // };

  return (
    <div className="page-wrapper" style={{ width: "85vw" }}>
      <div className="content">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <h4 className="page-title">Add Schedule</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <form>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Doctor Name</label>
                    <div className="cal-icon">
                      <select
                        className="form-control datetimepicker"
                        name="doctorName"
                        // value={formData.doctorName}
                        // onChange={handleChange}
                        style={{ height: "25px" }}
                      >
                        <option value="">Select</option>
                        <option value="Doctor Name 1">Doctor Name 1</option>
                        <option value="Doctor Name 2">Doctor Name 2</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Available Days</label>
                    <select
                      className="form-control datetimepicker"
                      name="availableDays"
                      // value={formData.availableDays}
                      // onChange={handleChange}
                      style={{ height: "25px" }}
                    >
                      <option value="Sunday">Sunday</option>
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                      <option value="Friday">Friday</option>
                      <option value="Saturday">Saturday</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label>Start Time</label>
                    <div class="time-icon form-control">
                    < DateTimePickerComponent  id="datetimepicker"/>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label>End Time</label>
                    <div className="time-icon">
                      <input
                        type="time"
                        className="form-control"
                        name="endTime"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  cols="30"
                  rows="4"
                  className="form-control"
                  name="message"
                  // value={formData.message}
                  // onChange={handleChange}
                ></textarea>
              </div>
              <div className="form-group">
                <label className="display-block">Schedule Status</label>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="scheduleStatus"
                    value="Active"
                    // checked={formData.scheduleStatus === "Active"}
                    // onChange={handleChange}
                  />
                  <label className="form-check-label">Active</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="scheduleStatus"
                    value="Inactive"
                    // checked={formData.scheduleStatus === "Inactive"}
                    // onChange={handleChange}
                  />
                  <label className="form-check-label">Inactive</label>
                </div>
              </div>
              <div className="m-t-20 text-center">
                <button className="btn btn-primary submit-btn" type="submit">
                  Create Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
