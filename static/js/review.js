
const reviewList = document.getElementById("reviewList");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const approvedCount = document.getElementById("approvedCount");

// Load submissions, teams and clues
async function loadSubmissions() {
    try {
        const [submissionResponse, teamResponse, clueResponse] =
            await Promise.all([
                fetch("/api/submissions/"),
                fetch("/api/teams/"),
                fetch("/api/clues/")
            ]);

        if (!submissionResponse.ok ||
            !teamResponse.ok ||
            !clueResponse.ok) {
            throw new Error("Failed to load data");
        }

        const submissions = await submissionResponse.json();
        const teams = await teamResponse.json();
        const clues = await clueResponse.json();

        // Create lookup tables
        const teamNames = {};
        teams.forEach(team => {
            teamNames[team.id] = team.name;
        });

        const clueNames = {};
        const cluePoints = {};

        clues.forEach(clue => {
            clueNames[clue.id] = clue.title;
            cluePoints[clue.id] = clue.points;
        });

        // Update statistics
        totalCount.textContent = submissions.length;

        pendingCount.textContent =
            submissions.filter(item => item.status === "pending").length;

        approvedCount.textContent =
            submissions.filter(item => item.status === "approved").length;

        // Clear previous submissions
        reviewList.innerHTML = "";

        if (submissions.length === 0) {
            reviewList.textContent = "No submissions available.";
            return;
        }

        // Display each submission
        submissions.forEach(submission => {
            const card = document.createElement("article");
            card.className = "review-card";

            const details = document.createElement("div");
            details.className = "review-details";

            const id = document.createElement("span");
            id.className = "review-id";
            id.textContent =
                `SUBMISSION #${String(submission.id).padStart(3, "0")}`;

            const team = document.createElement("h3");
            team.textContent =
                teamNames[submission.team] || "Unknown Team";

            const clue = document.createElement("p");
            clue.textContent =
                `Clue: ${clueNames[submission.clue] || "Unknown Clue"}`;

            const points = document.createElement("p");
            points.className = "review-points";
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

            // Display evidence image
            const image = document.createElement("img");
            image.src = submission.image_url;
            image.alt = "Submitted evidence";
            image.loading = "lazy";
            image.style.width = "150px";
            image.style.borderRadius = "10px";
            image.style.marginBottom = "12px";

            image.onerror = function () {
                image.alt = "Evidence image could not be loaded";
            };

            actions.appendChild(image);

            // Display description if available
            if (submission.description) {
                const description = document.createElement("p");
                description.textContent = submission.description;
                actions.appendChild(description);
            }

            // Add buttons only for pending submissions
            if (submission.status === "pending") {
                const approveButton = document.createElement("button");
                approveButton.className = "approve-btn";
                approveButton.textContent = "Approve";

                const rejectButton = document.createElement("button");
                rejectButton.className = "reject-btn";
                rejectButton.textContent = "Reject";

                approveButton.addEventListener("click", () => {
                    reviewSubmission(submission.id, "approved");
                });

                rejectButton.addEventListener("click", () => {
                    reviewSubmission(submission.id, "rejected");
                });

                actions.append(approveButton, rejectButton);
            }

            card.append(details, actions);
            reviewList.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading submissions:", error);
        reviewList.textContent =
            "Unable to load submissions. Please try again.";
    }
}

// Approve or reject a submission
async function reviewSubmission(id, decision) {
    const csrfToken = document.querySelector(
        '[name=csrfmiddlewaretoken]'
    )?.value;

    if (!csrfToken) {
        alert("CSRF token missing. Please refresh the page.");
        return;
    }

    try {
        const response = await fetch(
            `/api/submissions/${id}/review/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRFToken": csrfToken
                },
                body: JSON.stringify({
                    status: decision
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(result));
        }

        alert(`Submission ${decision} successfully!`);

        // Refresh the list and statistics
        loadSubmissions();

    } catch (error) {
        console.error("Review error:", error);
        alert("Unable to review this submission. Please try again.");
    }
}

// Load submissions when the page opens
loadSubmissions();
