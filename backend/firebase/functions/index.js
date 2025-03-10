const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");

var admin = require("firebase-admin");

var serviceAccount = require("./config/serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

async function testFirebaseAuth() {
  try {
    const testToken = await admin.auth().createCustomToken("testUserId");
    console.log("令牌成功:", testToken);
  } catch (error) {
    console.error("令牌失败:", error);
  }
}

const db = admin.firestore();

const app = express();
app.use(cors());
app.use(express.json());


app.post("/generateToken", async (req, res) => {
  let { studentId, firstName, sureName } = req.body;

  try {

    console.log("收到请求:", req.body);

    console.log(`查询 Firestore: studentId=${studentId}, firstName=${firstName}, sureName=${sureName}`);

    firstName = firstName.trim().toLowerCase();
    sureName = sureName.trim().toLowerCase();

    const snapshot = await db.collection("user_id")
      .where("studentId", "==", String(studentId))
      .where("firstName", "==", firstName.toLowerCase())
      .where("sureName", "==", sureName.toLowerCase())
      .get();

    if (snapshot.empty) {
      console.log("未找到匹配项");
      return res.status(401).json({ error: "The student ID or name is wrong, please re-enter!" });
    }

    const userData = snapshot.docs[0].data();
    console.log("成功:", userData);

    const customToken = await admin.auth().createCustomToken(userData.studentId);
    console.log("生成成功:", customToken);

    res.send(customToken);
  } catch (error) {
    console.error("服务器错误:", error);
    res.status(500).json({ error: "Server Error" });
  }
});


exports.api = functions.https.onRequest(app);
testFirebaseAuth();