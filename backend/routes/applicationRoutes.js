const express = require("express");

const {
    submitApplicationController,
    listApplicationsController,
    changeApplicationStatusController,
    removeApplicationController
} = require("../controllers/applicationController");

function createApplicationRoutes(db) {

    const router = express.Router();


    router.post("/", (req, res) => {
        return submitApplicationController(db, req, res);
    });

    router.get("/", (req, res) => {
        return listApplicationsController(db, req, res);
    });

    router.patch("/:id", (req, res) => {
        return changeApplicationStatusController(db, req, res);
    });

    router.delete("/:id", (req, res) => {
        return removeApplicationController(db, req, res);
    });

    return router;
}

module.exports = createApplicationRoutes;