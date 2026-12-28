document.addEventListener("DOMContentLoaded", function () {
    const submissionForm = document.getElementById("submissionForm");
    const clueSelect = document.getElementById("clue");
    const message = document.getElementById("submissionMessage");
    const submitButton = document.getElementById("submitButton");
    const teamInfo = document.getElementById("teamInfo");

    // Check required HTML elements
    if (!submissionForm || !clueSelect || !message ||
        !submitButton || !teamInfo) {
        console.error("Submission page HTML elements are missing.");
        return;
    }

    // Display messages
    function showMessage(text, color = "#dc3545") {
        message.textContent = text;
        message.style.color = color;
    }

    // Load logged-in student's details
    async function loadStudent() {
        try {
            const response = await fetch("/api/accounts/me/");

            if (!response.ok) {
                throw new Error("Please log in to submit evidence.");
            }

            const student = await response.json();

            if (!student.team) {
                throw new Error("Your team profile could not be found.");
            }

            teamInfo.textContent = student.team;

        } catch (error) {
            teamInfo.textContent = "Unable to load team";
            showMessage(error.message);
            console.error("Student loading error:", error);
        }
    }

    // Load active clues
    async function loadClues() {
        try {
            const response = await fetch("/api/clues/");

            if (!response.ok) {
                throw new Error("Could not load clues.");
            }

            const clues = await response.json();

            clueSelect.innerHTML =
                '<option value="">Select a clue</option>';

            clues.forEach(clue => {
                const option = document.createElement("option");

                option.value = clue.id;
                option.textContent =
                    `${clue.title} (${clue.points} points)`;

                clueSelect.appendChild(option);
            });

            if (clues.length === 0) {
                clueSelect.innerHTML =
                    '<option value="">No clues available</option>';
            }

        } catch (error) {
            clueSelect.innerHTML =
                '<option value="">Unable to load clues</option>';

            console.error("Clue loading error:", error);
        }
    }

    // Submit evidence
    submissionForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const clue = clueSelect.value;
        const imageUrl =
            document.getElementById("imageUrl").value.trim();
        const description =
            document.getElementById("description").value.trim();

        if (!clue || !imageUrl) {
            showMessage("Please complete all required fields.");
            return;
        }

        if (!imageUrl.startsWith("https://")) {
            showMessage("Please provide a valid HTTPS image URL.");
            return;
        }

        const csrfInput = submissionForm.querySelector(
            '[name="csrfmiddlewaretoken"]'
        );

        if (!csrfInput) {
            showMessage("Security token missing. Refresh the page.");
            return;
        }

        const submission = {
            clue: Number(clue),
            image_url: imageUrl,
            description: description
        };

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";

            const response = await fetch("/api/submissions/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrfInput.value
                },
                body: JSON.stringify(submission)
            });

            const result = await response.json();

            if (!response.ok) {
                const errorText =
                    result.detail ||
                    result.non_field_errors?.[0] ||
                    result.error ||
                    Object.values(result).flat().join(" ");

                throw new Error(
                    errorText || "Submission failed."
                );
            }

            showMessage(
                "Evidence submitted successfully! Status: Pending Review.",
                "#27976b"
            );

            submissionForm.reset();

        } catch (error) {
            console.error("Submission error:", error);
            showMessage(error.message);

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Submit Evidence →";
        }
    });

    // Initialize page
    loadStudent();
    loadClues();

});
