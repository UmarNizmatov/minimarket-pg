import dotenv from "dotenv";
import { createTables } from "./config/db.js";
import app from "./app.js";

dotenv.config();
await createTables();
app.listen(PORT, (data) => {
  console.log("Server is running...", data);
});
