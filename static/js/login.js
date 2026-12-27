
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        const csrfToken = loginForm.querySelector(
            '[name="csrfmiddlewaretoken"]'
        ).value;

        try {

            const response = await fetch("/api/accounts/login/", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrfToken
                },

                credentials: "same-origin",

                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const result = await response.json();

            if (!response.ok) {

                loginMessage.textContent =
                    result.error || "Invalid username or password.";

                loginMessage.style.color = "red";

                return;
            }

            loginMessage.textContent =
                "Login successful! Welcome, " + result.full_name + "!";

            loginMessage.style.color = "green";

            // Redirect to homepage after successful login
            setTimeout(function () {
                window.location.href = "/";
            }, 1000);

        } catch (error) {

            loginMessage.textContent =
                "Something went wrong. Please try again.";

            loginMessage.style.color = "red";

            console.error(error);

        }

    });

});
