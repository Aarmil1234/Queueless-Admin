import React, { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";

const Setting = () => {
  const [timer, setTimer] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (timer < 1 || timer > 120) {
      alert("Please enter a valid time between 1 and 120 minutes.");
      return;
    }
    alert(`Appointment timing set to ${timer} minutes.`);
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <div className="settings-form p-4 shadow rounded bg-white">
            <h3 className="mb-4 text-center">Appointment Settings</h3>
            <Form onSubmit={handleSubmit}>
              <Form.Group controlId="appointmentTimer">
                <Form.Label>Set Average Time for One Appointment (in minutes)</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  max="120"
                  placeholder="Enter time (e.g., 30)"
                  value={timer}
                  onChange={(e) => setTimer(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="text-center mt-4">
                <Button variant="primary" type="submit">
                  Save Settings
                </Button>
              </div>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Setting;
