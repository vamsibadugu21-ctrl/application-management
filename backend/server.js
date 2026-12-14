const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const createApplicationRoutes = require("./routes/applicationRoutes");


const app = express();

app.use(cors({

    origin: "http://127.0.0.1:5500"
}))
app.use(express.json());
const PORT = 3001;

app.get("/health", (req,res) => {

    res.json({message: "Backend is working"});

});



let db;

async function startServer() {

    db = await connectDB();

    app.use("/applications", createApplicationRoutes(db));


    app.listen(PORT, () => {
        console.log("Server is running on port " + PORT);

    });

}
startServer().catch(error => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
});
