const test = require("node:test");
const assert = require("node:assert/strict");

const validateApplication = require("../validators/applicationValidator");

test("should accept a valid application", () => {

    const application = {
        name: "Test Applicant",
        email: "test@example.com",
        description: "Testing application validation"
    };

    const result = validateApplication(application);

    assert.equal(result.valid, true);

});

test("should reject an empty applicant name", () => {

    const application = {

        name: "",
        email: "test@example.com",
        description: "Testing empty applicant name"
    };

    const result = validateApplication(application);

    assert.equal(result.valid, false);

    assert.equal(result.message, "Applicant name is required");
});

test("should reject a name containing numbers", () => {

    const application = {
    name: "Vamsi123",
    email: "test@example.com,",
    description: "Testing invalid applicant name"
};

const result = validateApplication(application);

assert.equal(result.valid, false);
assert.equal(result.message, "Invalid applicant name");

});

test("should reject an invalid email address", () => {

    const application = {
        name: "Test Applicant",
        email: "invalidemail",
        description: "Testing invalid email"
    };

    const result = validateApplication(application);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Invalid email address");
});

test("should reject an empty description", () => {
    const application = {
        name: "Test Applicant",
        email: "test@example.com",
        description: ""
    };

    const result = validateApplication(application);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Application description is required");
});

