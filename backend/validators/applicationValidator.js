function validateApplication(data) {
    const { name, email, description} = data || {};

    if (typeof name !== "string" || name.trim() === "") {
        return {
            valid: false,
            message: "Applicant name is required"
        };
    }
    const nameRegex = /^[a-zA-Z ]+$/;

    if(!nameRegex.test(name.trim())) {
        return {
            valid: false,
            message: "Invalid applicant name"
        };
    }

    if (typeof email !== "string" || email.trim() === "") {
        return {
            valid: false,
            message: "Email is required"
        };
    }



    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return {
            valid: false,
            message: "Invalid email address"
        };
    }

    if (typeof description !== "string" || description.trim() === "") {
        return {
            valid: false,
            message: "Application description is required"
        };
    }


    return {
        valid: true
    };
}
module.exports = validateApplication;