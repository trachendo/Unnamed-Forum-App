const username_box = document.querySelector("#username");
const password_box = document.querySelector("#password");
const account_submit = document.querySelector("#submit");

account_submit.onclick = function createAccount() {
    if (localStorage.getItem("username")) {
        alert("You've already made an account! Redirecting to main page...");
        location.href = "../interface.html";
    }
    for (const element of username_box.value) {
        if (element === " ") {
            alert("Please don't use spaces in your username!");
            return 0;
        } 
    }
    for (const element of password_box.value) {
        if (element === " ") {
            alert("Please don't use spaces in your password!");
            return 0;
        }
        if (element === " " || password_box.value.length < 8) {
            alert("Please don't use spaces in your password and please type a password with 8 characters or more!");
            return 0;
        }
    }
    if (username_box.value === "" || password_box.value === "") {
        alert("Please type in your username and password!");
        return 0;
    }
    if (password_box.value.length < 8) {
        alert("Please type a password with 8 characters or more!");
        return 0;
    }

    // now we pretend that we put the username
    // and password in a database

    localStorage.setItem("username", username_box.value);
    location.href = "../interface.html";
}