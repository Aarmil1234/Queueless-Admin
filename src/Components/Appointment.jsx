import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";
import "./../Scss/Style.scss";
import DetailsIcon from "../Img/right-from-bracket-solid.svg";
import calendarIcon from "../Img/calendar-days-solid.svg";
import { apiRequest } from "../reusable";
import moment from "moment";

const Appointments = () => {
  const [hospitalId, setHospitalId] = useState(null);
  useEffect(() => {
    const hospitalCookie = document.cookie
      .split("; ")
      .find(row => row.startsWith("hospitalId="))
      ?.split("=")[1];

    setHospitalId(hospitalCookie);
  }, [])

  // console.log("hospitalId",hospitalId);

  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState([]);
  const [rescheduleTime, setRescheduleTime] = useState({ hours: "", minutes: "", period: "AM" });
  const [comment, setComment] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [appointmentStatus, setAppointmentStatus] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [dateFilter, setDateFilter] = useState('today');
  const [isLoading, setIsLoading] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    name: "",
    date: "",
    time: "",
    disease: "",
    mobileNumber: "",
  });


  // { id: 1, name: "Aarmil Sadarani", date: "21-03-2025", time: "10:30 AM", disease: "Fever", emergency: false, originalIndex: 0, inTime: null, outTime: null },
  // { id: 2, name: "Aarmil", date: "22-03-2025", time: "11:00 AM", disease: "Cold", emergency: false, originalIndex: 1, inTime: null, outTime: null },

  const handleRescheduleClick = (appointment) => {
    // console.log("appointment", appointment);

    // appointment['fullName'] = fullName;
    // appointment['mobilenumber'] = mobileNumber;

    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  const handleRescheduleSubmit = async (e) => {
    // console.log("e", selectedAppointment);
    // selectedAppointment['appointmentTime'] = rescheduleTime.hours + ":" + rescheduleTime.minutes + " " + rescheduleTime.period
    // selectedAppointment['appointmentTime'] = moment(selectedAppointment['appointmentTime']).format('HH:mm:ss')
    const timeString = rescheduleTime.hours + ":" + rescheduleTime.minutes + " " + rescheduleTime.period;
    selectedAppointment['appointmentTime'] = moment(timeString, 'h:mm A').format('HH:mm:ss');
    // console.log(
    //   "selectedAppointment", selectedAppointment
    // );

    // selectedAppointment['appointmentId'] = selectedAppointment['_id'];
    delete selectedAppointment['_id'];
    delete selectedAppointment['delete'];
    delete selectedAppointment['disease'];
    delete selectedAppointment['duration'];
    delete selectedAppointment['isEmergency'];

    e.preventDefault();
    const rescheduleAppointment = await apiRequest('post', 'admin/editappointmentdetails', selectedAppointment, false);

    alert(
      `Appointment rescheduled to ${rescheduleTime.hours}:${rescheduleTime.minutes} ${rescheduleTime.period} for ${comment}.`
    );
    setShowModal(false);
    setRescheduleTime({ hours: "", minutes: "", period: "AM" });
    setComment("");
    appointmentListApiCall();
  };

  const handleEmergencyChange = (id) => {
    setAppointments((prevAppointments) => {
      const updatedAppointments = prevAppointments.map((appointment, index) =>
        appointment.id === id ? { ...appointment, emergency: !appointment.emergency, originalIndex: appointment.originalIndex ?? index } : appointment
      );
      return updatedAppointments.sort((a, b) => b.emergency - a.emergency || a.originalIndex - b.originalIndex);
    });
  };

  const handleInOutClick = async (appointmentId, type) => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const addInTime = await apiRequest('post', 'admin/updateappointmenttimebytype', { appointmentId: appointmentId, type: type }, false);
    await appointmentListApiCall();
  };

  const appointmentListApiCall = async (filter = dateFilter) => {
    setIsLoading(true); // Show preloader
    try {
      const result = await apiRequest(
        'post',
        'admin/getappointmentswithdetails',
        { dateFilter: filter, hospitalId: hospitalId },
        false
      );
      // console.log("result.data",result.data);

      setAppointments(result.data);
    } catch (error) {
      console.error("Failed to fetch appointments", error);
    } finally {
      setIsLoading(false); // Hide preloader
    }
  };

  // console.log("result.data",appointments);

  const handleClientPrescribe = (appointment) => {
    // console.log("appointment",appointment);
    setSelectedAppointment(appointment);
    setShowDetailModal(true);
  };

  const handleAppointmentStatus = async (type) => {
    // console.log("type", type);
    let param = {
      doctorId: "681bafceb4b251a7e9c8c849",
      isAvailable: type
    }
    // type == 'stop' ?
    setAppointmentStatus(type)
    //  : setAppointmentStatus(false);
    const appointmentStatus = await apiRequest('post', 'admin/doctorUpdateAvailable', param, false);
    // console.log("appointmentStatus", appointmentStatus);

  }

  const editappointmentdetailsv2 = async (e) => {
    e.preventDefault(); // Fix: Use event from the form submit
    const form = e.target;

    const formData = new FormData(form);
    // console.log("formData", formData);
    // console.log("selected", selectedAppointment.appointmentId);


    const param = {
      chiefComplaints: formData.get("chiefComplaints"),
      probableDiagnosis: formData.get("diagnosis"),
      prescriptionList: formData.get("prescription"),
      labInvestigations: formData.get("labTests"),
      doctorRemarks: formData.get("remarks"),
      appointmentId: selectedAppointment.appointmentId, // Assuming you have this in selectedAppointment
    };

    const labReportFile = formData.get("labReport");

    if (labReportFile && labReportFile.size > 0) {
      param.labReportFile = labReportFile;
    }

    // console.log("Submitting params:", param);

    // If you're sending file, use FormData, else use JSON
    const finalFormData = new FormData();
    for (let key in param) {
      finalFormData.append(key, param[key]);
    }

    const response = await apiRequest("patch", "admin/editappointmentdetailsv2", finalFormData, true);
    if (response.status === 200) {
      // console.log("response.data.status",response.status);

      // if (response.data.status == 200) {
      setShowDetailModal(false);//  
      appointmentListApiCall();
      return alert(response.message);
      // } else {
      //   return alert(response.data.message);
      // }
    } else {
      return alert("Error submitting details");
    }

    // Handle the response as needed
  };


  useEffect(() => {
    hospitalId != null &&
      appointmentListApiCall(dateFilter);
  }, [hospitalId]);

  // console.log("sortedAppointments", sortedAppointments);

  return (
    <>
      <div className="d-flex justify-content-end align-items-center m-3">
        {/* {!appointmentStatus ?
          <Button variant="success" onClick={() => handleAppointmentStatus(true)}>
            &#x2713; Resume Appointment
          </Button>
          :
          <Button variant="danger" onClick={() => handleAppointmentStatus(false)}>
            X Stop Appointment
          </Button>

        } */}
        <div className="d-flex justify-content-end align-items-center m-3">
          <Form.Select
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              appointmentListApiCall(e.target.value); // Call with selected filter
            }}
            style={{ width: "200px" }}
          >
            <option value="all">All</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>Km aavta bandh thy gya? mne  su khbr jo nee
          </Form.Select>
        </div>

        <Button variant="primary" onClick={() => setShowCreateModal(true)}>
          ➕ Create Appointment
        </Button>
      </div>

      <div className="appointments-container">
        <h2 className="">📅 Appointments</h2>
        {isLoading ? (
          <div className="text-center my-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <Table striped bordered hover className="appointments-table">

            <thead>
              <tr>
                <th>#</th>
                <th>Patient Name</th>
                <th>Appointment Date</th>
                <th>Time</th>
                <th>Disease</th>
                <th>In Time</th>
                <th>Out Time</th>
                <th>Actions</th>
                <th>Details</th>
                <th>Emergency</th>
              </tr>
            </thead>
            <tbody>
              {
                (() => {
                  let rowCounter = 1;
                  const sortedAppointments = appointments.flatMap((appointment) =>
                    appointment.appointmentDetails
                      .filter((details) => moment(details.appointmentDate).isSameOrAfter(moment(), 'day'))
                      .map((details) => ({
                        ...details,
                        fullName: appointment.fullName,
                        emergency: appointment.emergency,
                        appointmentId: appointment._id,
                      }))
                  ).sort((a, b) => {
                    const dateA = moment(`${a.appointmentDate} ${a.appointmentTime}`, "YYYY-MM-DD HH:mm:ss");
                    const dateB = moment(`${b.appointmentDate} ${b.appointmentTime}`, "YYYY-MM-DD HH:mm:ss");
                    return dateA - dateB;
                  });

                  return sortedAppointments.map((details) => (
                    <tr key={details._id}>
                      <td>{rowCounter++}</td>
                      <td>{details.fullName}</td>
                      <td>{moment(details.appointmentDate).format('DD-MM-YYYY')}</td>
                      <td>{details.appointmentTime}</td>
                      <td>{details.disease}</td>
                      <td>{details.inTime || "--"}</td>
                      <td>{details.outTime || "--"}</td>
                      <td>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={() => handleInOutClick(details._id, "in")}
                          disabled={details.inTime}
                        >
                          In
                        </Button>{" "}
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleInOutClick(details._id, "out")}
                        >
                          Out
                        </Button>{" "}
                        <img
                          src={calendarIcon}
                          alt="Reschedule"
                          className="reschedule-icon"
                          onClick={() => handleRescheduleClick(details)}
                          style={{ cursor: "pointer", width: "20px" }}
                        />
                      </td>
                      <td>
                        <img
                          src={DetailsIcon}
                          alt="Details"
                          className="reschedule-icon"
                          onClick={() => handleClientPrescribe(details)}
                          style={{ cursor: "pointer", width: "20px" }}
                        />
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          checked={details.emergency}
                          onChange={() => handleEmergencyChange(details._id)}
                        />
                      </td>
                    </tr>
                  ));
                })()
              }
            </tbody>
          </Table>
        )}
        {/* // */}
        <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>🧾 Patient Details & Uploads</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedAppointment ? (
              
              <Form onSubmit={editappointmentdetailsv2}>
                <div className="client-details mb-3">
                  <p><strong>👤 Name:</strong> {selectedAppointment.fullName}</p>
                  <p><strong>📅 Appointment Date:</strong> {selectedAppointment.appointmentDate ? moment(selectedAppointment.appointmentDate).format('DD-MM-YYYY') : ''}</p>
                  <p><strong>⏰ Time:</strong> {selectedAppointment.appointmentTime}</p>
                  <p><strong>🦠 Disease:</strong> {selectedAppointment.disease}</p>
                  <p><strong>🚨 Emergency:</strong> {selectedAppointment.emergency ? "Yes" : "No"}</p>
                </div>

                <Form.Group className="mb-3">
                  <Form.Label>🧏‍♂️ Chief Complaints</Form.Label>
                  <Form.Control defaultValue={selectedAppointment.chiefComplaints} as="textarea" name="chiefComplaints" rows={2} placeholder="Enter patient's chief complaints..." required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>🔍 Probable Diagnosis</Form.Label>
                  <Form.Control defaultValue={selectedAppointment.probableDiagnosis} as="textarea" name="diagnosis" rows={2} placeholder="Enter doctor's probable diagnosis..." required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>💊 Prescription List</Form.Label>
                  <Form.Control defaultValue={selectedAppointment.prescriptionList} as="textarea" name="prescription" rows={3} placeholder="Add medicine name, dose, and frequency..." required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>🧫 Lab Investigations</Form.Label>
                  <Form.Control defaultValue={selectedAppointment.labInvestigations} as="textarea" name="labTests" rows={2} placeholder="Suggest required lab tests here..." required />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>📁 Upload Lab Reports</Form.Label>
                  <Form.Control type="file" name="labReport" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>📝 Doctor's Remarks</Form.Label>
                  <Form.Control defaultValue={selectedAppointment.doctorRemarks} as="textarea" name="remarks" rows={2} placeholder="Add your final remarks..." />
                </Form.Group>

                <div className="text-center">
                  <Button variant="primary" type="submit">Submit</Button>
                </div>
              </Form>

            ) : (
              <p>No details available.</p>
            )}
          </Modal.Body>
        </Modal>

        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>⏳ Reschedule Appointment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleRescheduleSubmit}>
              <Form.Group>
                <Form.Label>Enter New Time</Form.Label>
                <div className="time-inputs">
                  <Form.Control
                    as="select"
                    value={rescheduleTime.hours}
                    onChange={(e) => setRescheduleTime({ ...rescheduleTime, hours: e.target.value })}
                    required
                  >
                    <option value="">HH</option>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((hour) => (
                      <option key={hour} value={hour}>{hour}</option>
                    ))}
                  </Form.Control>
                  <span>:</span>
                  <Form.Control
                    as="select"
                    value={rescheduleTime.minutes}
                    onChange={(e) => setRescheduleTime({ ...rescheduleTime, minutes: e.target.value })}
                    required
                  >
                    <option value="">MM</option>
                    {Array.from({ length: 60 }, (_, i) => (
                      <option key={i} value={i < 10 ? `0${i}` : i}>{i < 10 ? `0${i}` : i}</option>
                    ))}
                  </Form.Control>
                  <Form.Control
                    as="select"
                    value={rescheduleTime.period}
                    onChange={(e) => setRescheduleTime({ ...rescheduleTime, period: e.target.value })}
                    required
                  >
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </Form.Control>
                </div>
              </Form.Group>

              <Form.Group className="mt-3">
                <Form.Label>Reason for Rescheduling</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter your reason..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="text-center mt-4">
                <Button variant="primary" type="submit">
                  Reschedule Appointment
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      </div>
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>➕ Create New Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={async (e) => {
            e.preventDefault();
            setIsLoading(true);
            try {
              const newId = appointments.length ? appointments[appointments.length - 1].id + 1 : 1;
              const appointmentToAdd = {
                // id: newId || "",
                hospitalId: hospitalId,
                doctorId: "685da2217be4f15a3b6ada01",
                fullName: newAppointment.name || "",
                mobilenumber: newAppointment.mobileNumber || "",
                appointmentDate: newAppointment.date || "",
                appointmentTime: newAppointment.time,
                disease: newAppointment.disease,
                emergency: false,
                originalIndex: appointments.length,
                inTime: '',
                outTime: '',
              };
              // if (newId != "" || newId != null) {
              //   appointmentToAdd['id'] = newId;
              // }
              const addAppointment = await apiRequest('post', 'admin/addappointment', appointmentToAdd, false);

              // setAppointments([...appointments, appointmentToAdd]);
              setShowCreateModal(false);
              setNewAppointment({ name: "", date: "", time: "", disease: "", mobileNumber: "" });
              appointmentListApiCall();
            } catch (error) {
              console.error("Error creating appointment", error);
              alert("Something went wrong while creating appointment.");
            } finally {
              setIsLoading(false); // Hide loader
            }
          }}>
            <Form.Group>
              <Form.Label>Patient Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Patient name"
                value={newAppointment.name}
                onChange={(e) => setNewAppointment({ ...newAppointment, name: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group>
              <Form.Label>Patient Mobile Number</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter Patient mobile number"
                value={newAppointment.mobileNumber}
                onChange={(e) => setNewAppointment({ ...newAppointment, mobileNumber: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Appointment Date</Form.Label>
              <Form.Control
                type="date"
                value={newAppointment.date}
                onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mt-2">
              <Form.Label>Time (24-hour format)</Form.Label>
              <Form.Control
                type="time"
                value={newAppointment.time}
                onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                required
              />
            </Form.Group>


            <Form.Group className="mt-2">
              <Form.Label>Disease</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter disease"
                value={newAppointment.disease}
                onChange={(e) => setNewAppointment({ ...newAppointment, disease: e.target.value })}
                required
              />
            </Form.Group>

            <div className="text-center mt-4">
              <Button variant="success" type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Creating...
                  </>
                ) : (
                  'Create Appointment'
                )}
              </Button>

            </div>
          </Form>
        </Modal.Body>
      </Modal>

    </>
  );
};

export default Appointments;
