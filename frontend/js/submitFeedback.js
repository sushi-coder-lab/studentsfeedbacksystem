const stars = document.querySelectorAll(".star");
const ratingInput = document.getElementById("rating");

let selectedRating = 0;

// Star Rating System

stars.forEach((star) => {
  star.addEventListener("click", () => {
    selectedRating = star.dataset.value;

    ratingInput.value = selectedRating;

    stars.forEach((s) => {
      s.classList.remove("active");
    });

    for (let i = 0; i < selectedRating; i++) {
      stars[i].classList.add("active");
    }
  });
});

// Form Submit

const form = document.getElementById("feedbackForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;
  const rating = document.getElementById("rating").value;

  if (!name || !rating || !comment) {
    alert("Please fill all fields and select a rating");
    return;
  }

  try {
    const response = await fetch(
      "https://studentsfeedbacksystem.onrender.com/feedback",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          rating,
          comment,
        }),
      }
    );

    const data = await response.json();
    alert(data.message);

    form.reset();

    ratingInput.value = 0;

    stars.forEach((star) => {
      star.classList.remove("active");
    });

  } catch (error) {
    console.log(error);
    alert("Error submitting feedback");
  }
});
