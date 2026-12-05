function toggleMenu() {
    document.querySelector("nav").classList.toggle("show");
}

function sendMessage() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill all details!");
    }
    else {
        alert("Thank you " + name + "! Message submitted.");

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
    }
}