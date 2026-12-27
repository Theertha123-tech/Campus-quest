
document.addEventListener("DOMContentLoaded", async function () {

    const userName = document.getElementById("userName");
    const logoutBtn = document.getElementById("logoutBtn");

    const csrfToken = document.querySelector(
        '[name="csrfmiddlewaretoken"]'
    ).value;

    // Check logged-in user
    try {

        const response = await fetch("/api/accounts/me/", {
            method: "GET",
            credentials: "same-origin"
        });

        if (response.ok) {

            const user = await response.json();

            userName.textContent = user.full_name;
            logoutBtn.style.display = "inline-block";

        } else {

            userName.textContent = "Student Portal";
            logoutBtn.style.display = "none";

        }

    } catch (error) {

        console.error("Unable to fetch user:", error);

    }

    // Logout
    logoutBtn.addEventListener("click", async function () {

        try {

            const response = await fetch("/api/accounts/logout/", {

                method: "POST",

                headers: {
                    "X-CSRFToken": csrfToken
                },

                credentials: "same-origin"

            });

            if (response.ok) {

                window.location.href = "/login/";

            } else {

                alert("Unable to logout. Please try again.");

            }

        } catch (error) {

            console.error("Logout error:", error);
            alert("Something went wrong.");

        }

    });

});
