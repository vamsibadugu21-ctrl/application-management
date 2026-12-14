const {
    submitApplication,
    listApplications,
    changeApplicationStatus,
    removeApplication
} = require("../services/applicationService");


async function submitApplicationController(db, req, res) {

    try {

        const result = await submitApplication(db, req.body);

        if (!result.success) {

            return res.status(400).json({
                message: result.message
            });
        }

        res.status(201).json({
            message: result.message,
            id: result.id
        });

        } catch (error) {

        console.error("POST error:", error);

        res.status(500).json({
            message: "Failed to save application"
        });
    }
}

async function listApplicationsController(db, req, res) {

    try {

        const applications = await listApplications(db);

        res.status(200).json(applications);

    } catch(error) {

        console.error("GET error:", error);

        res.status(500).json({

            message: "Failed to retrive applications"
        });


    }
}

async function changeApplicationStatusController(db, req, res) {
    try {

        const id = req.params.id;
        const status = req.body.status;

        const result = await changeApplicationStatus(db, id, status);

        if (!result.success) {

            if (result.code === "NOT_FOUND") {
                return res.status(404).json({
                    message: result.message
                });
            }

            return res.status(400).json({
                message: result.message
            });
        }

        return res.status(200).json({
            message: result.message
        });

    } catch(error) {

        console.error("PATCH error:", error);

        res.status(500).json({
            message: "Failed to update application"
        });
    }
}

async function removeApplicationController(db, req, res) {

    try {

        const id = req.params.id;

        const result = await removeApplication(db, id);

        if(!result.success) {

            if(result.code === "NOT_FOUND") {

                return res.status(404).json({
                    message: result.message
                });


            }

            return res.status(400),json({

                message: result.message
            });
        }

        res.status(200).json({
            message: result.message
        });

    } catch (error) {

        console.error("DELETE error:", error);

        res.status(500).json({
            message: "Failed to delete application"
        });
    }
}
module.exports = {

    submitApplicationController,
    listApplicationsController,
    changeApplicationStatusController,
    removeApplicationController
};