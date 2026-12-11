const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const { ObjectId } = require("mongodb");

const app = express();

app.use(cors({

    origin: "http://127.0.0.1:5500"
}))
app.use(express.json());
const PORT = 3001;

app.get("/health", (req,res) => {

    res.json({message: "Backend is working"});

});

app.post("/applications", async (req,res) => {
  try {

    const { name, email, description } = req.body || {};

    if(typeof name!== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "Applicant name  is required"
        });
    }

    const nameRegex = /^[a-zA-Z ]+$/;
    if(!nameRegex.test(name.trim())) {
        return res.status(400).json({
            message: "Invalid applicant name"
        });
    }

    if(typeof email !== "string" || email.trim() === "") {
        return res.status(400).json({
            message: "Email is required"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email.trim())) {
        return res.status(400).json({
            message: "Invalid email address"
        });
    }

    if(typeof description !== "string" || description.trim() === "") {
        return res.status(400).json({
            message: "Application description is required"
        });
    }

    const application = {

        name: name.trim(),
        email: email.trim(),
        description: description.trim(),
        status: "Submitted"
    };
    
    const result = await db
          .collection("applications")
          .insertOne(application);

    
    res.status(201).json({
        message: "Application saved successfully",
        id: result.insertedId
    });
  } catch (error) {

    console.error("Failed to save application:", error.message);

    res.status(500).json({
        message: "Failed to save application"
    });
  }
    
});

app.get("/applications", async (req, res) => {

    try {

        const applications = await db
              .collection("applications")
              .find()
              .toArray();

       res.status(200).json(applications);
    } catch (error) {
        console.error(error.message);

        res.status(500).json({

            message: "Failed to retrieve applications"
        });
    }
});

app.patch("/applications/:id", async (req, res) => {

try {

    const id = req.params.id;
    const status = req.body.status;

    if(!ObjectId.isValid(id)) {
        return res.status(400).json({
            message: "Invalid application ID"
        });
    }


  const allowedStatuses = [

    "Submitted",
    "In Review",
    "Approved",
    "Rejected"
  ];

  if(!allowedStatuses.includes(status)) {
    return res.status(400).json({
        message: "Invalid status"
    });
  }

 const result = await db
       .collection("applications")
       .updateOne(
        { _id: new ObjectId(id) },
        { $set: { status: status } }
       );

       if(result.matchedCount === 0) {
        return res.status(400).json({
            message: "Application not found"
        });
       }

       res.status(200).json({
        message: "Application updated successfully"
       });

    } catch(error) {

        console.error(error.message);

        res.status(500).json({
            message: "Failed to update application"
        });
    }
    

});

app.delete("/applications/:id", async (req, res) => {

    try {
        const id = req.params.id;

        if(!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const result = await db
              .collection("applications")
              .deleteOne({ _id: new ObjectId(id) });

              if(result.deletedCount === 0) {
                return res.status(404).json({
                    message: "Application not found"
                });
              }

              res.status(200).json({
                message: "Application deleted successfully"
              });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to delete application"
        });
    }
});


let db;

async function startServer() {
    db = await connectDB();

    app.listen(PORT, () => {
        console.log("Server is running on port " + PORT);

    });

}
startServer().catch(error => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
});

