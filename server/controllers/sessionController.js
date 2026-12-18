const User = require("../models/User");

const StudySession = require("../models/StudySession");

const addSession = async (req, res) => {
    try {
        const { subject, topic, studyDate, duration, reminderTime } = req.body;

        if (!subject || !topic || !studyDate || !duration || !reminderTime) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const session = await StudySession.create({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: req.user.id
        });

        res.status(201).json({
            message: "Study session added successfully",
            session
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getSessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user.id
        }).sort({ studyDate: 1 });

        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            { new: true, runValidators: true }
        );

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.json({
            message: "Study session updated successfully",
            session
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


const deleteSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!session) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        res.json({
            message: "Session deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const toggleStatus = async (req, res) => {
    try {
        const session = await StudySession.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        session.status =
            session.status === "Pending" ? "Completed" : "Pending";

        await session.save();

        res.json({
            message: "Session status updated",
            session
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getSessionsByEmail = async (req, res) => {
    try {
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({
                message: "Please enter an email address"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Only allow the logged-in user to access their own sessions
        if (user._id.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot access another user's sessions"
            });
        }

        const sessions = await StudySession.find({
            user: user._id
        }).sort({ studyDate: 1 });

        res.status(200).json({
            message: "Study sessions fetched successfully",
            email: user.email,
            totalSessions: sessions.length,
            sessions
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addSession,
    getSessions,
    getSessionsByEmail,
    updateSession,
    deleteSession,
    toggleStatus
};