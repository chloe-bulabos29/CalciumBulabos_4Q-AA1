function validateForm() {

    //cLEAR ALL ERRORS
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("catError").innerHTML = "";
    document.getElementById("checkError").innerHTML = "";
    document.getElementById("visitError").innerHTML = "";
    document.getElementById("success").innerHTML = "";

    let isValid = true;


    //PERSONAL INFORMATION
    let name = document.getElementById("fullname").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Birthdate required.";
        isValid = false;
    }

    let sex = document.getElementsByName("sex");
    let sexSelected = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexSelected = true;
        }
    }
    if (!sexSelected) {
        document.getElementById("sexError").innerHTML = "Select a sex.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Invalid email.";
        isValid = false;
    }


    //ACCOUNT DETAILS
    let username = document.getElementById("username").value;
    let pattern = /^[a-zA-Z0-9]+$/; //Only allows letters and numbers in username

    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML = "Username must be 8–20 chars.";
        isValid = false;
    }

    if (!pattern.test(username)) {
        document.getElementById("userError").innerHTML = "Letters & numbers only.";
        isValid = false;
    }

    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "Password too short.";
        isValid = false;
    }

    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Needs uppercase letter.";
        isValid = false;
    }

    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Needs lowercase letter.";
        isValid = false;
    }

    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML = "Needs a number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirm").value;
    if (password !== confirm) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }


    //TOPIC QUESTIONS
    let category = document.getElementById("category").value;
    if (category === "") {
        document.getElementById("catError").innerHTML = "Choose a category.";
        isValid = false;
    }

    let checks = document.getElementsByName("interest");
    let checked = false;
    for (let i = 0; i < checks.length; i++) {
        if (checks[i].checked) {
            checked = true;
        }
    }
    if (!checked) {
        document.getElementById("checkError").innerHTML = "Select at least one.";
        isValid = false;
    }

    let visit = document.getElementsByName("visit");
    let visitSelected = false;
    for (let i = 0; i < visit.length; i++) {
        if (visit[i].checked) {
            visitSelected = true;
        }
    }
    if (!visitSelected) {
        document.getElementById("visitError").innerHTML = "Select one option.";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        document.getElementById("success").innerHTML = "Signup successful!";
    }

    return isValid;
}