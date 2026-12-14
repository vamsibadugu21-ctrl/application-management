
const validateApplication = require("../validators/applicationValidator");
const { ObjectId } = require("mongodb");

const {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication
} = require("../repositories/applicationRepository");



async function submitApplication(db, data) {

    const validation = validateApplication(data);

    if(!validation.valid) {
        return {
            success: false,
            message: validation.message
        };
    }

    const application = {

        name: data.name.trim(),
        email: data.email.trim(),
        description: data.description.trim(),
        status: "Submitted"
    };

    const result = await createApplication(db, application);

    return {
        success: true,
        message: "application saved successfully",
        id: result.insertedId
    };
}

async function listApplications(db) {

    const applications = await getApplications(db);

    return applications;
}

async function changeApplicationStatus(db, id, status) {
    if(!ObjectId.isValid(id)) {
        return {
            success: false,
            message: "Invalid application ID"
        };
    }

    const allowedStatuses = [
        "Submitted",
        "In Review",
        "Approved",
        "Rejected"
    ];

    if(!allowedStatuses.includes(status)) {
        return {
            success: false,
            message: "Invalid status"
        };
    }

    const result = await updateApplication(db, id, status);

    if(result.matchedCount === 0) {
        return {
            success: false,
            code: "NOT_FOUND",
            message: "Application not found"
        };
    }

    return {
        success: true,
        message: "Application updated successfully"
    };
}

async function removeApplication(db, id) {

    if(!ObjectId.isValid(id)) {
        return {
            success: false,
            message: "Invalid application ID"
        };
    }

    const result = await deleteApplication(db, id);

    if (result.deletedCount === 0) {
        return {
            success: false,
            code: "NOT_FOUND",
            message: "Application not found"
        };
    }

    return {

        success: true,
        message: "Application deleted successfully"
    };
}



module.exports = {
    submitApplication,
    listApplications,
    changeApplicationStatus,
    removeApplication
};