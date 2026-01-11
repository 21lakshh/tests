import { app } from "./index.js";
import dotenv from "dotenv";

dotenv.config();

app.listen(3000, () => {
    console.log("Server is running on port 3000");
    console.log("Making sure env is loaded correctly:", process.env.DATABASE_URL);
});