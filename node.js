const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors()); // Allow all origins
app.use(express.json());

url1 = "http://14.161.34.83:8080";
url = "http://14.161.34.83:8082";

headers = {
  Authorization: "token c44a72499de8487:0edff90e18cb480",
  Accept: "application/json",
  "Content-Type": "application/json",
};

app.post("/InventoryController/startInventoryRequest", async (req, res) => {
  try {
    const response = await axios.post(
      `${url}/InventoryController/startInventoryRequest`,
      req.body,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Start error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post("/InventoryController/stopInventoryRequest", async (req, res) => {
  try {
    const response = await axios.post(
      `${url}/InventoryController/stopInventoryRequest`,
      req.body,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    if (response.data.message !== "success") {
      return res.json(response.data);
    }

    const result = await axios.post(
      `${url}/InventoryController/tagReporting`,
      req.body,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.json(result.data);
  } catch (err) {
    console.error("Stop error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post("/InventoryController/tagReportingDataAndIndex", async (req, res) => {
  try {
    const response = await axios.post(
      `${url}/InventoryController/tagReportingDataAndIndex`,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Start error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post("/InventoryController/clearCacheTagAndIndex", async (req, res) => {
  try {
    const response = await axios.post(
      `${url}/InventoryController/clearCacheTagAndIndex`,
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("Start error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post("/upload-tag", async (req, res) => {
  try {
    console.log("req.body: ", req.body);
    res.json({ status: "success" });
  } catch (err) {
    console.error("Stop error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get("/whatsup", async (req, res) => {
  try {
    res.json({ hello: "whatsup" });
  } catch (err) {
    console.error("Start error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Proxy server on http://localhost:5000"));
