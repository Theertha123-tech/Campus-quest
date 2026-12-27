
document.addEventListener("DOMContentLoaded", async function () {

    const leaderboardList = document.getElementById("leaderboardList");

    // Load leaderboard
    try {

        const response = await fetch("/api/leaderboard/");
        const teams = await response.json();

        leaderboardList.innerHTML = "";

        teams.forEach((team, index) => {

            const item = document.createElement("div");
            item.className = "leaderboard-item";

            item.innerHTML = `
                <span>${String(index + 1).padStart(2, "0")}</span>
                <strong>${team.team_name}</strong>
                <span>${team.total_points} pts</span>
            `;

            leaderboardList.appendChild(item);

        });

    } catch (error) {

        console.error("Leaderboard error:", error);
        leaderboardList.textContent = "Unable to load leaderboard.";

    }

    // Load logged-in student's team progress
    try {

        const response = await fetch("/api/accounts/me/", {
            credentials: "same-origin"
        });

        if (!response.ok) {
            return;
        }

        const user = await response.json();

        const teamName = document.getElementById("progressTeamName");
        const scoreElement = document.getElementById("progressScore");
        const progressFill = document.getElementById("progressFill");

        const score = user.team_score;

        teamName.textContent = user.team;
        scoreElement.textContent = score;

        const percentage = Math.min((score / 50) * 100, 100);

        progressFill.style.width = percentage + "%";

    } catch (error) {

        console.error("Team progress error:", error);

    }

});
