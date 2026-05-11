import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const DATABASE_ID = process.env.NOTION_DATABASE_ID;

app.get("/api/pages", async (req, res) => {
  try {
    const response = await axios.post(
      `https://api.notion.com/v1/databases/${DATABASE_ID}/query`,
      {},
      {
        headers: {
          Authorization: `Bearer ${NOTION_TOKEN}`,
          "Notion-Version": "2022-06-28",
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data.results);

  } catch (error) {
    console.log("FULL ERROR:", error.response?.data);

    res.status(500).json({
      message: "Notion API Fehler",
      details: error.response?.data
    });
  }
});

app.listen(3001, () => {
  console.log("Backend läuft auf http://localhost:3001");
});