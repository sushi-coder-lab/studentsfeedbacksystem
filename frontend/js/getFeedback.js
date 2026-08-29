const feedbackContainer = document.getElementById("feedbackContainer");

const totalFeedbacks = document.getElementById("totalFeedbacks");

const emptyState =
  document.getElementById(
    "emptyState"
  );

async function loadFeedbacks() {
  try {
    const response = await fetch(
      "https://studentsfeedbacksystem.onrender.com/feedback"
    );

    const feedbacks =
      await response.json();

    totalFeedbacks.textContent =
      feedbacks.length;

    if (feedbacks.length === 0) {
      emptyState.style.display = "block";

      return;
    }

    emptyState.style.display =
      "none";

    feedbackContainer.innerHTML =
      "";

    feedbacks.forEach(
      (feedback) => {
        const rating = Number(feedback.rating) || 0;
        const stars = "★".repeat(Math.min(5, Math.max(0, rating))) + "☆".repeat(Math.max(0, 5 - rating));

        feedbackContainer.innerHTML += `
          <div class="feedback-card-item">
            <div class="feedback-card-top">
              <h3>${feedback.name}</h3>
              <span class="feedback-rating">${stars} (${rating}/5)</span>
            </div>
            <p class="feedback-comment">${feedback.comment}</p>
          </div>
        `;
      }
    );
  } catch (error) {
    console.log(error);
  }
}

loadFeedbacks();