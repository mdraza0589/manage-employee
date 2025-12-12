import express from "express";
import dbConnection from "./db.js";
import dotenv from "dotenv";
import adminRouter from './Routes/admin-routes.js'
import userRoutes from "./Routes/user-routes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

await dbConnection();

app.use('/api/admin', adminRouter)
app.use("/api/users", userRoutes);



app.listen(PORT, () => {
    console.log(`Server is live on port ${PORT}`);
});



