document.addEventListener("DOMContentLoaded", function () {

    const reviewList = document.getElementById("reviewList");
    const totalCount = document.getElementById("totalCount");
    const pendingCount = document.getElementById("pendingCount");
    const approvedCount = document.getElementById("approvedCount");

    async function loadSubmissions() {
        try {
            const [submissionResponse, teamResponse, clueResponse] =
                await Promise.all([
                    fetch("/api/submissions/"),
                    fetch("/api/teams/"),
                    fetch("/api/clues/")
                ]);

            if (!submissionResponse.ok) {
                throw new Error("Could not load submissions.");
            }

            if (!teamResponse.ok || !clueResponse.ok) {
                throw new Error("Could not load team or clue details.");
            }

            const submissions = await submissionResponse.json();
            const teams = await teamResponse.json();
            const clues = await clueResponse.json();

            const teamNames = {};
            teams.forEach(team => teamNames[team.id] = team.name);

            const clueNames = {};
            const cluePoints = {};

            clues.forEach(clue => {
                clueNames[clue.id] = clue.title;
                cluePoints[clue.id] = clue.points;
            });

            totalCount.textContent = submissions.length;

            pendingCount.textContent =
                submissions.filter(s => s.status === "pending").length;

            approvedCount.textContent =
                submissions.filter(s => s.status === "approved").length;

            reviewList.innerHTML = "";

            if (submissions.length === 0) {
                reviewList.textContent = "No submissions available.";
                return;
            }

            submissions.forEach(submission => {

                const card = document.createElement("article");
                card.className = "review-card";

                const details = document.createElement("div");
                details.className = "review-details";

                const id = document.createElement("span");
                id.className = "review-id";
                id.textContent = `SUBMISSION #${submission.id}`;

                const team = document.createElement("h3");
                team.textContent =
                    teamNames[submission.team] || "Unknown Team";

                const clue = document.createElement("p");
                clue.textContent =
                    `Clue: ${clueNames[submission.clue] || "Unknown Clue"}`;

                const points = document.createElement("p");
                points.textContent =
                    `${cluePoints[submission.clue] ?? 0} Points`;

                const status = document.createElement("span");
                status.className = `review-status ${submission.status}`;
                status.textContent =
                    submission.status.charAt(0).toUpperCase() +
                    submission.status.slice(1);

                details.append(id, team, clue, points, status);

                const actions = document.createElement("div");
                actions.className = "review-actions";

                // Evidence image
                if (submission.image_url) {
                    const image = document.createElement("img");

                    image.src = submission.image_url;
                    image.alt = "Evidence submitted by " +
                        (teamNames[submission.team] || "team");

                    image.className = "evidence-preview";

                    image.onerror = function () {
                        image.alt = "Evidence image unavailable";
                        image.style.display = "none";
                    };

                    actions.appendChild(image);
                }

                // Submission description
                if (submission.description) {
                    const description = document.createElement("p");
                    description.textContent = submission.description;
                    description.className = "evidence-description";

                    actions.appendChild(description);
                }

                // Submission date
                if (submission.submitted_at) {
                    const date = document.createElement("p");

                    date.className = "submission-date";
                    date.textContent =
                        "Submitted: " +
                        new Date(submission.submitted_at).toLocaleString();

                    actions.appendChild(date);
                }

                // Approve and Reject buttons
                if (submission.status === "pending") {

                    const approveButton = document.createElement("button");
                    approveButton.className = "approve-btn";
                    approveButton.textContent = "Approve";

                    const rejectButton = document.createElement("button");
                    rejectButton.className = "reject-btn";
                    rejectButton.textContent = "Reject";

                    approveButton.addEventListener("click", () =>
                        reviewSubmission(submission.id, "approved")
                    );

                    rejectButton.addEventListener("click", () =>
                        reviewSubmission(submission.id, "rejected")
                    );

                    actions.append(approveButton, rejectButton);
                }

                card.append(details, actions);
                reviewList.appendChild(card);
            });

        } catch (error) {
            console.error("Loading error:", error);
            reviewList.textContent = error.message;
        }
    }

    async function reviewSubmission(id, decision) {

        const csrfInput = document.querySelector(
            '[name="csrfmiddlewaretoken"]'
        );

        if (!csrfInput) {
            alert("CSRF token missing. Refresh the page.");
            return;
        }

        if (!confirm(`Are you sure you want to ${decision} this submission?`)) {
            return;
        }

        try {
            const response = await fetch(
                `/api/submissions/${id}/review/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "X-CSRFToken": csrfInput.value
                    },
                    body: JSON.stringify({ status: decision })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.detail ||
                    result.error ||
                    JSON.stringify(result)
                );
            }

            alert(`Submission ${decision} successfully!`);
            await loadSubmissions();

        } catch (error) {
            console.error("Review error:", error);
            alert(error.message);
        }
    }

    loadSubmissions();
});