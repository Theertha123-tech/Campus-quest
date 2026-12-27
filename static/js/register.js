
document.addEventListener("DOMContentLoaded", function () {

    const registerType = document.getElementById("registerType");
    const leaderForm = document.getElementById("leaderForm");
    const memberForm = document.getElementById("memberForm");
    const message = document.getElementById("message");

    // Switch between team leader and team member registration
    registerType.addEventListener("change", function () {

        message.textContent = "";

        if (registerType.value === "leader") {
            leaderForm.style.display = "block";
            memberForm.style.display = "none";
        } else {
            leaderForm.style.display = "none";
            memberForm.style.display = "block";
        }

    });

    // Get CSRF token from the selected form
    function getCSRFToken(form) {
        return form.querySelector(
            '[name="csrfmiddlewaretoken"]'
        ).value;
    }

    // Display messages
    function showMessage(text, success = false) {
        message.textContent = text;
        message.style.color = success ? "green" : "red";
    }

    // Handle team leader registration
    leaderForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {
            full_name: document.getElementById("leaderName").value,
            team_name: document.getElementById("teamName").value,
            username: document.getElementById("leaderUsername").value,
            email: document.getElementById("leaderEmail").value,
            password: document.getElementById("leaderPassword").value
        };

        try {

            const response = await fetch("/api/accounts/register/team/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": getCSRFToken(leaderForm)
                },
                credentials: "same-origin",
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                showMessage(
                    Object.values(result).flat().join(" ")
                );
                return;
            }

            showMessage(
                "Team created successfully! Your team code is: " +
                result.team_code,
                true
            );

            leaderForm.reset();

        } catch (error) {

            showMessage("Something went wrong. Please try again.");
            console.error(error);

        }

    });

    // Handle team member registration
    memberForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {
            full_name: document.getElementById("memberName").value,
            team_code: document.getElementById("teamCode").value,
            username: document.getElementById("memberUsername").value,
            email: document.getElementById("memberEmail").value,
            password: document.getElementById("memberPassword").value
        };

        try {

            const response = await fetch("/api/accounts/register/member/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": getCSRFToken(memberForm)
                },
                credentials: "same-origin",
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                showMessage(
                    Object.values(result).flat().join(" ")
                );
                return;
            }

            showMessage(
                "Registration successful! You can now log in.",
                true
            );

            memberForm.reset();

        } catch (error) {

            showMessage("Something went wrong. Please try again.");
            console.error(error);

        }

    });

});
