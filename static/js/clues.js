
// Get HTML elements
const cluesContainer = document.getElementById("cluesContainer");
const clueCount = document.getElementById("clueCount");

// Fetch clues from Django API
async function loadClues() {
    try {
        const response = await fetch("/api/clues/");

        if (!response.ok) {
            throw new Error("Failed to fetch clues");
        }

        const clues = await response.json();

        // Display number of clues
        clueCount.textContent = `${clues.length} Challenges`;

        // Clear loading message
        cluesContainer.innerHTML = "";

        if (clues.length === 0) {
            cluesContainer.textContent = "No clues available.";
            return;
        }

        // Create a card for each clue
        clues.forEach((clue, index) => {
            const card = document.createElement("article");
            card.className = "clue-card";

            const number = document.createElement("div");
            number.className = "clue-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const icon = document.createElement("div");
            icon.className = "clue-icon";
            icon.textContent = "🧭";

            const title = document.createElement("h3");
            title.textContent = clue.title;

            const description = document.createElement("p");
            description.textContent = clue.description;

            const footer = document.createElement("div");
            footer.className = "clue-footer";

            const points = document.createElement("span");
            points.textContent = `${clue.points} Points`;

            const status = document.createElement("span");
            status.className = "open";
            status.textContent = "Available";

            footer.append(points, status);

            card.append(
                number,
                icon,
                title,
                description,
                footer
            );

            cluesContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading clues:", error);

        clueCount.textContent = "Unable to load";

        cluesContainer.textContent =
            "Unable to load clues. Please try again later.";
    }
}

// Load clues when homepage opens
loadClues();
