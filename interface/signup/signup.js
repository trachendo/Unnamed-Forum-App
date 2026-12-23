const username_box = document.querySelector("#username");
const password_box = document.querySelector("#password");
const username = document.querySelector("#finalusername");
const account_submit = document.querySelector("#submit");

account_submit.onclick = function createAccount() {
    for (element of username_box.value) {
        if (element.value === " ") {
            alert("Please don't use spaces in your username!");
            return 0;
        } 
    }
    for (element of password_box.value) {
        if (element.value === " ") {
            alert("Please don't use spaces in your password!");
            return 0;
        }
        if (element.value === " " || password_box.value.length < 8) {
            alert("Please don't use spaces in your password and please type a password with 8 characters or more!");
            return 0;
        }
    }
    if (username_box.value === "") {
        alert("Please type in your username!");
        return 0;
    }
    if (password_box.value === "") {
        alert("Please type in your password!");
        return 0;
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

    username.textContent = username_box.value;
}