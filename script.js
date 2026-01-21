function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "admin" && password === "admin") {
        alert("Login successful!");
        message.style.color = "green";
        message.innerText = "Welcome, Admin!";
    } else {
        message.style.color = "red";
        message.innerText = "Invalid username or password";
    }
}
