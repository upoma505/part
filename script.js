document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let studentId = document.getElementById("studentId").value.trim();
    let email = document.getElementById("email").value.trim();
    let credit = document.getElementById("credit").value;
    let department = document.getElementById("department").value;
    let error = document.getElementById("error");

    if (firstName === "" || lastName === "") {
        error.innerText = "First name and last name cannot be empty.";
    } else if (!studentId.includes("-")) {
        error.innerText = 'Student ID must contain "-".';
    } else if (!email.includes("@student.aiub.edu")) {
        error.innerText = "Invalid student email.";
    } else if (credit === "" || credit < 0 || credit >= 148) {
        error.innerText = "Credit must be between 0 and 147.";
    } else if (department === "") {
        error.innerText = "Please select a department.";
    } else {
        error.innerText = "";

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${firstName} ${lastName}</td>
            <td>${studentId}</td>
            <td>${email}</td>
            <td>${credit}</td>
            <td>${department}</td>
        `;

        document.getElementById("studentList").appendChild(row);
        document.getElementById("studentForm").reset();
    }
});