const submitBtn = document.getElementById("submitBtn");
submitBtn.addEventListener("click", async () => {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const description = document.getElementById("description").value;
    const application = {
       name: name,
       email: email,
       description: description

    };
    console.log(application);
    const jsonData = JSON.stringify(application);
    console.log(jsonData);
    console.log(typeof application);
    console.log(typeof jsonData);

    const response = await fetch("http://localhost:3001/applications", {

        method: "POST",
        headers: {

            "Content-Type": "application/json"
        },

        body: jsonData

    });

    const result = await response.json();
    console.log(result);
    alert(result.message);



});

async function loadApplications() {

    const response = await fetch(
        "http://localhost:3001/applications"
    );

    const applications = await response.json();


    const tableBody = document.getElementById("applicationList");

    tableBody.innerHTML = "";

    applications.forEach((application) => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = application.name;

        const emailCell = document.createElement("td");
        emailCell.textContent = application.email;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = application.description;

        const statusCell = document.createElement("td");
        statusCell.textContent = application.status || "submitted";

        const actionCell = document.createElement("td");

        const statusDropdown = document.createElement("select");

        const statuses = [
            "Submitted",
            "In Review",
            "Approved",
            "Rejected"
        ];

        statuses.forEach((status) => {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            statusDropdown.appendChild(option);
        });

        statusDropdown.value = application.status || "Submitted";

        const updateBtn = document.createElement("button");

        updateBtn.textContent = "Update";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", async () => {

         const confirmed = confirm("Are you sure you want to delete this application?");

         if(!confirmed) {
            return;
         }

         const response = await fetch(
            `http://localhost:3001/applications/${application._id}`,
            {
                method: "DELETE"
            }
         );

         const result = await response.json();

         alert(result.message);

         if(response.ok) {
            await loadApplications();
         }

        });

        updateBtn.addEventListener("click", async () => {

            const newStatus = statusDropdown.value;

            console.log(application._id);
            console.log(newStatus);

            const response = await fetch(
                `http://localhost:3001/applications/${application._id}`,

                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            const result = await response.json();

            alert(result.message);

            if(response.ok) {
                await loadApplications();
            }
        });

    

        actionCell.appendChild(statusDropdown);
        actionCell.appendChild(updateBtn);
        actionCell.appendChild(deleteBtn)

        row.appendChild(nameCell);
        row.appendChild(emailCell);
        row.appendChild(descriptionCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
    });
}

loadApplications();