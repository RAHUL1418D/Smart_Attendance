//SmartAttendance/backend/routes/triggerRoutes.js
const express = require("express");
const router = express.Router();
const { spawn } = require("child_process");
const path = require("path");

// Global variable to keep track of the running child process
let currentChildProcess = null;

// Endpoint to run attendance script
router.post("/run-attendance-script", (req, res) => {
  console.log("'/run-attendance-script' endpoint was triggered");

  const { selectedCourse, teacherId } = req.body; // Retrieve values from the request
  const scriptPath = "C:\\MINE\\MP\\src\\face_recognitionPro.py";

  // Prepare the arguments array
  const args = [scriptPath, selectedCourse, teacherId];

  try {
    // Launch the Python script using spawn
    currentChildProcess = spawn("python", args);

    // Attach an error event listener to catch immediate failures
    currentChildProcess.on("error", (err) => {
      console.error("Failed to start the script:", err);
      return res.status(500).json({ success: false, error: err.message });
    });
    
    // Optional: Listen for stdout and stderr to capture output in real-time
    currentChildProcess.stdout.on("data", data => {
      console.log(`stdout: ${data}`);
    });
    currentChildProcess.stderr.on("data", data => {
      console.error(`stderr: ${data}`);
    });

    // Send an immediate response because the script is running in the background
    console.log("Script started successfully");
    res.json({ success: true, message: "Script started" });
    
  } catch (e) {
    console.error("Exception while starting script:", e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// Endpoint to stop the attendance script
router.post("/stop-attendance", (req, res) => {
  console.log("'/stop-attendance' endpoint was triggered");

  if (currentChildProcess) {
    // Attempt to stop the script by killing the child process
    currentChildProcess.kill("SIGTERM"); // or "SIGINT" if needed
    console.log("Attendance script stopped.");
    currentChildProcess = null;
    return res.json({ success: true, message: "Attendance script stopped." });
  } else {
    console.warn("No attendance script is currently running.");
    return res.status(400).json({ success: false, message: "No attendance script is currently running." });
  }
});

module.exports = router;
