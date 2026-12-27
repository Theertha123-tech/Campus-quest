
const submissionForm = document.getElementById("submissionForm");
const teamSelect = document.getElementById("team");
const clueSelect = document.getElementById("clue");
const message = document.getElementById("submissionMessage");
const submitButton = document.getElementById("submitButton");

// Load teams from Django API
async function loadTeams() {
    try {
        const response = await fetch("/api/teams/");
        if (!response.ok) throw new Error("Could not load teams");

        const teams = await response.json();
        teamSelect.innerHTML = '<option value="">Select your team</option>';

        teams.forEach(team => {
            const option = document.createElement("option");
            option.value = team.id;
            option.textContent = team.name;
            teamSelect.appendChild(option);
        });

        if (teams.length === 0) {
            teamSelect.innerHTML = '<option value="">No teams available</option>';
        }
    } catch (error) {
        teamSelect.innerHTML = '<option value="">Unable to load teams</option>';
        console.error(error);
    }
}

// Load clues from Django API
async function loadClues() {
    try {
        const response = await fetch("/api/clues/");
        if (!response.ok) throw new Error("Could not load clues");

        const clues = await response.json();
        clueSelect.innerHTML = '<option value="">Select a clue</option>';

        clues.forEach(clue => {
            const option = document.createElement("option");
            option.value = clue.id;
            option.textContent = `${clue.title} (${clue.points} points)`;
            clueSelect.appendChild(option);
        });
    } catch (error) {
        clueSelect.innerHTML = '<option value="">Unable to load clues</option>';
        console.error(error);
    }
}

// Submit evidence to Django API
submissionForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const team = teamSelect.value;
    const clue = clueSelect.value;
    const imageUrl = document.getElementById("imageUrl").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!team || !clue || !imageUrl) {
        message.textContent = "Please complete all required fields.";
        return;
    }

    if (!imageUrl.startsWith("https://")) {
        message.textContent = "Please provide an HTTPS image URL.";
        return;
    }

    const submission = {
        team: Number(team),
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
    "X-CSRFToken": document.querySelector(
        '[name=csrfmiddlewaretoken]'
    ).value
},
            body: JSON.stringify(submission)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(result));
        }

        message.textContent = "Evidence submitted successfully! Status: Pending Review.";
        message.style.color = "#27976b";
        submissionForm.reset();

    } catch (error) {
        console.error("Submission error:", error);
        message.textContent = "Submission failed. Please check your details and try again.";
        message.style.color = "#dc3545";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Evidence →";
    }
});

// Load dropdown options when the page opens
loadTeams();
loadClues();
