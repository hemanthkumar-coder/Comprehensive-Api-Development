import express from "express";
import { PORT } from "./config/env-config.js";

const app = express();

app.listen(PORT, async () => {
  try {
    console.log(`Server Running at Port ${PORT}`);
  } catch (err) {
    console.log(`Server Error....`);
    console.log(`Err ${err.message}`);
  }
});
