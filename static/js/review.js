function reviewSubmission(button, status) {
    const reviewCard = button.closest(".review-card");
    const statusElement = reviewCard.querySelector(".review-status");
    const actions = reviewCard.querySelector(".review-actions");

    // Update the status
    statusElement.textContent = status;
    statusElement.className = "review-status " + status.toLowerCase();

    // Remove the action buttons
    actions.innerHTML = `<p>Submission ${status.toLowerCase()}.</p>`;

    // Update statistics
    updateReviewStats();
}

function updateReviewStats() {
    const statuses = document.querySelectorAll(".review-status");

    let pending = 0;
    let approved = 0;
    let rejected = 0;

    statuses.forEach(status => {
        if (status.textContent.trim() === "Pending") pending++;
        if (status.textContent.trim() === "Approved") approved++;
        if (status.textContent.trim() === "Rejected") rejected++;
    });

    document.querySelector("#pendingCount").textContent = pending;
    document.querySelector("#approvedCount").textContent = approved;
    document.querySelector("#rejectedCount").textContent = rejected;
}