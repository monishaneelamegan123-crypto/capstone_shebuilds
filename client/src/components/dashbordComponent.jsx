
import { useEffect, useState, useContext } from "react";
import { UserContext } from "../App";

export function Dashboard() {
  const { token, user } = useContext(UserContext);

  const [sessions, setSessions] = useState([]);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    subject: "",
    topic: "",
    studyDate: "",
    duration: "",
    reminderTime: ""
  });

  const getSessions = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/sessions", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setSessions(Array.isArray(data) ? data : data.sessions || []);
      } else {
        setMessage(data.message || "Unable to load sessions");
      }
    } catch {
      setMessage("Server connection failed");
    }
  };

  useEffect(() => {
    if (token) {
      getSessions();
    }
  }, [token]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const editSession = (session) => {
    setEditId(session._id);

    setForm({
      subject: session.subject,
      topic: session.topic,
      studyDate: new Date(session.studyDate).toLocaleDateString("en-CA"),
      duration: session.duration,
      reminderTime: session.reminderTime
    });
  };

  const updateSession = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:3000/api/sessions/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Session updated successfully!");
        setEditId(null);
        getSessions();
      } else {
        setMessage(data.message || "Unable to update session");
      }
    } catch {
      setMessage("Server connection failed");
    }
  };

  const updateStatus = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/sessions/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status: "Completed" })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSessions(sessions.map(session =>
          session._id === id
            ? { ...session, status: "Completed" }
            : session
        ));

        setMessage("Session completed successfully!");
      } else {
        setMessage(data.message || "Unable to update status");
      }
    } catch {
      setMessage("Server connection failed");
    }
  };

  const deleteSession = async (id) => {
    if (!window.confirm("Are you sure you want to delete this session?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3000/api/sessions/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSessions(sessions.filter(session => session._id !== id));
        setMessage("Session deleted successfully!");
      } else {
        setMessage(data.message || "Unable to delete session");
      }
    } catch {
      setMessage("Server connection failed");
    }
  };

  const completedSessions = sessions.filter(
    session => session.status === "Completed"
  );

  const totalMinutes = completedSessions.reduce(
    (total, session) => total + Number(session.duration),
    0
  );

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Smart Study Planner Dashboard
      </h2>

      {user && (
        <h5 className="mb-3">
          Welcome, {user.name}!
        </h5>
      )}

      {message && (
        <div className="alert alert-info">{message}</div>
      )}

      <div className="row mb-4">

        <div className="col-md-4 mb-3">
          <div className="card bg-primary text-white p-3 text-center">
            <h5>Total Sessions</h5>
            <h2>{sessions.length}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-success text-white p-3 text-center">
            <h5>Completed Sessions</h5>
            <h2>{completedSessions.length}</h2>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card bg-info text-white p-3 text-center">
            <h5>Minutes Completed</h5>
            <h2>{totalMinutes}</h2>
          </div>
        </div>

      </div>

      {editId && (
        <div className="card shadow p-4 mb-4">

          <h4>Edit Study Session</h4>

          <form onSubmit={updateSession}>

            <input
              className="form-control mb-3"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />

            <input
              className="form-control mb-3"
              name="topic"
              placeholder="Topic"
              value={form.topic}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              className="form-control mb-3"
              name="studyDate"
              value={form.studyDate}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              type="time"
              className="form-control mb-3"
              name="reminderTime"
              value={form.reminderTime}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn btn-primary me-2">
              Save Changes
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setEditId(null)}
            >
              Cancel
            </button>

          </form>
        </div>
      )}

      <h4 className="mb-3">All Study Sessions</h4>

      {sessions.length === 0 ? (
        <p className="text-center text-muted">
          No study sessions found.
        </p>
      ) : (

        <div className="row">

          {sessions.map(session => (

            <div className="col-md-6 mb-3" key={session._id}>

              <div className="card shadow p-3">

                <h5>{session.subject}</h5>

                <p><strong>Topic:</strong> {session.topic}</p>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(session.studyDate).toLocaleDateString()}
                </p>

                <p>
                  <strong>Duration:</strong> {session.duration} minutes
                </p>

                <p>
                  <strong>Reminder:</strong> {session.reminderTime}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className={
                    session.status === "Completed"
                      ? "badge bg-success"
                      : "badge bg-warning text-dark"
                  }>
                    {session.status}
                  </span>
                </p>

                <div className="d-flex gap-2 flex-wrap">

                  {session.status !== "Completed" && (
                    <>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => editSession(session)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => updateStatus(session._id)}
                      >
                        Mark Completed
                      </button>
                    </>
                  )}

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteSession(session._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}
