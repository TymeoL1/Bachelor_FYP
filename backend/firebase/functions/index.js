const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");

var admin = require("firebase-admin");

var serviceAccount = require("./config/serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Test Firebase authentication
async function testFirebaseAuth() {
  try {
    const testToken = await admin.auth().createCustomToken("testUserId");
    console.log("Token generation successful:", testToken);
  } catch (error) {
    console.error("Token generation failed:", error);
  }
}

const db = admin.firestore();

const app = express();
app.use(cors());
app.use(express.json());

// API endpoint for generating Firebase Authentication tokens
app.post("/generateToken", async (req, res) => {
  try {
    const { studentId, firstName, sureName, password } = req.body;

    if (!studentId) {
      return res.status(400).json({ error: "Student ID is required." });
    }

    if (password) {
      console.log(`Password login query: studentId=${studentId}, password=${password}`);

      const userRef = db.collection("user_id").doc(studentId);
      const userDoc = await userRef.get();

      if (!userDoc.exists) {
        console.log("User ID does not exist");
        return res.status(401).json({ error: "Student ID not found." });
      }

      const storedPassword = userDoc.data().password;
      if (storedPassword !== password) {
        console.log("Incorrect password");
        return res.status(401).json({ error: "Invalid password." });
      }

      console.log("Password matched, generating Firebase token...");
      const customToken = await admin.auth().createCustomToken(studentId);
      console.log("Token generation successful:", customToken);
      return res.json({ token: customToken });

    } else if (firstName && sureName) {
      console.log(`First-time login query: studentId=${studentId}, firstName=${firstName}, sureName=${sureName}`);

      const normalizedFirstName = firstName.trim().toLowerCase();
      const normalizedSureName = sureName.trim().toLowerCase();

      const snapshot = await db.collection("user_id")
        .where("studentId", "==", String(studentId))
        .where("firstName", "==", normalizedFirstName)
        .where("sureName", "==", normalizedSureName)
        .get();

      if (snapshot.empty) {
        console.log("First-time login match failed");
        return res.status(401).json({ error: "Invalid student details." });
      }

      console.log("First-time login match successful");
      const customToken = await admin.auth().createCustomToken(studentId);
      return res.json({ token: customToken });

    } else {
      return res.status(400).json({ error: "Missing required fields." });
    }

  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

exports.api = functions.https.onRequest(app);
testFirebaseAuth();
