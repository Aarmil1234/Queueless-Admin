import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";
import "./../Scss/Style.scss";
import DetailsIcon from "../Img/right-from-bracket-solid.svg";
import { apiRequest } from "../reusable";
import moment from "moment";

const ClientList = () => {
  const [hospitalId, setHospitalId] = useState(null);
  useEffect(() => {
    const hospitalCookie = document.cookie
      .split("; ")
      .find(row => row.startsWith("hospitalId="))
      ?.split("=")[1];

    setHospitalId(hospitalCookie);
  }, [])

  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState([]);
  const [rescheduleTime, setRescheduleTime] = useState({ hours: "", minutes: "", period: "AM" });
  const [comment, setComment] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [appointments, setAppointments] = useState([]);

  const handleRescheduleClick = (appointment) => {
    setSelectedAppointment(appointment);
    setShowModal(true);
  };

  const handleRescheduleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Appointment rescheduled to ${rescheduleTime.hours}:${rescheduleTime.minutes} ${rescheduleTime.period} for ${selectedAppointment?.name}.`
    );
    setShowModal(false);
    setRescheduleTime({ hours: "", minutes: "", period: "AM" });
    setComment("");
  };

  const handleEmergencyChange = (id) => {
    setAppointments((prevAppointments) => {
      const updatedAppointments = prevAppointments.map((appointment, index) =>
        appointment.id === id
          ? { ...appointment, emergency: !appointment.emergency, originalIndex: appointment.originalIndex ?? index }
          : appointment
      );
      return updatedAppointments.sort((a, b) => b.emergency - a.emergency || a.originalIndex - b.originalIndex);
    });
  };

  const userListApiCall = async () => {
    const result = await apiRequest('post', 'admin/getappointmentswithdetails', { hospitalId: hospitalId }, false);
    setAppointments(result.data);
  };

  useEffect(() => {
    hospitalId != null &&
    userListApiCall();
  }, [hospitalId]);
  // console.log("appointment",appointments);

  return (
    <>
      <div className="d-flex justify-content-end align-items-center m-3">
        <Form.Select
          style={{ width: "200px" }}
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="w-auto"
        >
          <option value="">All Dates</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="lastMonth">Last Month</option>baki badhu chalech aa ek j nai
        </Form.Select>
        <Form.Control
          type="text"
          className="form-control ms-2"
          style={{ width: "250px" }}
          placeholder="Search by patient name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      </div>
      <div className="appointments-container">
        <div className="top-bar d-flex justify-content-between align-items-center w-100 mb-3">
          <h2 className="text-center">Patients</h2>

        </div>

        <Table striped bordered hover className="appointments-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Patient Name</th>
              <th>Appointment Date</th>
              <th>Time</th>
              <th>Disease</th>

            </tr>
          </thead>
          <tbody>
            {appointments
              .filter((appointment) => {
                const fullName = appointment?.user?.[0]?.fullName || '';
                const nameMatch = fullName.toLowerCase().includes(searchTerm.toLowerCase());

                const matchesDate = appointment.appointmentDetails.some((details) => {
                  const date = moment(details.appointmentDate);
                  if (dateFilter === "today") {
                    return date.isSame(moment(), "day");
                  } else if (dateFilter === "week") {
                    return date.isSame(moment(), "week");
                  } else if (dateFilter === "month") {
                    return date.isSame(moment(), "month");
                  } else if (dateFilter === "lastMonth") {
                    const lastMonth = moment().subtract(1, "months");
                    return (
                      date.month() === lastMonth.month() &&
                      date.year() === lastMonth.year()
                    );
                  }
                  return true;
                });

                return nameMatch && matchesDate;
              })
              .map((appointment, index) =>
                appointment.appointmentDetails.map((details, idx) => (
                  <tr key={`${appointment._id}-${idx}`}>
                    <td>{index + 1}</td>
                    <td>{appointment.user?.[0]?.fullName || 'N/A'}</td>
                    <td>{moment(details.appointmentDate).format('DD-MM-YYYY')}</td>
                    <td>{details.appointmentTime}</td>
                    <td>{details.disease}</td>
                    
                  </tr>
                ))
              )}
          </tbody>

        </Table>


      </div>
    </>
  );
};

export default ClientList;
