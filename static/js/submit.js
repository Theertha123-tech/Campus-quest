
const submissionForm = document.getElementById("submissionForm");

if (submissionForm) {
    submissionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const team = document.getElementById("team").value.trim();
        const clue = document.getElementById("clue").value;
        const imageUrl = document.getElementById("imageUrl").value.trim();
        const description = document.getElementById("description").value.trim();

        const message = document.getElementById("submissionMessage");

        if (!team || !clue || !imageUrl) {
            message.textContent = "Please fill in all required fields.";
            message.style.color = "#dc3545";
            return;
        }

        if (!imageUrl.startsWith("https://")) {
            message.textContent = "Please provide an HTTPS image URL.";
            message.style.color = "#dc3545";
            return;
        }

        const submission = {
            team: team,
            clue: clue,
            imageUrl: imageUrl,
            description: description,
            status: "Pending"
        };

        console.log("New submission:", submission);

        message.textContent = "Evidence submitted successfully! Status: Pending Review.";
        message.style.color = "#27976b";

        submissionForm.reset();
    });
}
