
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";

export function AddSession() {
  const { token } = useContext(UserContext);
  const navigate = useNavigate();

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const [form, setForm] = useState({
    subject: "",
    topic: "",
    studyDate: "",
    duration: "",
    reminderTime: "",
    status: "Pending"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.studyDate < minDate) {
      setMessage("Please select today or a future date");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/api/sessions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...form,
            duration: Number(form.duration)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Failed to add session");
        return;
      }

      setMessage("Study session added successfully!");

      setForm({
        subject: "",
        topic: "",
        studyDate: "",
        duration: "",
        reminderTime: "",
        status: "Pending"
      });

      navigate("/dashboard");

    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Study Session</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Subject</label>
          <input
            type="text"
            name="subject"
            className="form-control"
            value={form.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Topic</label>
          <input
            type="text"
            name="topic"
            className="form-control"
            value={form.topic}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Study Date</label>
          <input
            type="date"
            name="studyDate"
            className="form-control"
            value={form.studyDate}
            min={minDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label>Duration (Minutes)</label>
          <input
            type="number"
            name="duration"
            className="form-control"
            value={form.duration}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="mb-3">
          <label>Reminder Time</label>
          <input
            type="time"
            name="reminderTime"
            className="form-control"
            value={form.reminderTime}
            onChange={handleChange}
          />
        </div>

        {message && <p>{message}</p>}

        <button type="submit" className="btn btn-primary">
          Add Session
        </button>

      </form>
    </div>
  );
}
