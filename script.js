const reviews = [
    {
        name: "Rahul kumar",
        role: "Regular Customer",
        initial: "R",
        rating: "★★★★★",
        message: "Amazing experience! The service was excellent and everything exceeded my expectations."
    },
    {
        name: "Riya Sharma",
        role: "Happy Customer",
        initial: "R",
        rating: "★★★★★",
        message: "I absolutely loved the experience. The quality and attention to detail were wonderful."
    },
    {
        name: "Rosy Singh",
        role: "Verified Customer",
        initial: "R",
        rating: "★★★★★",
        message: "Great service and a very smooth experience. I would definitely recommend it!"
    },
    {
        name: "Parth Sharma",
        role: "Regular Customer",
        initial: "P",
        rating: "★★★★★",
        message: "Everything was perfect! I am very happy with the service and will come back again."
    }
];

const reviewContainer = document.getElementById("reviewContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function displayReviews() {
    reviewContainer.innerHTML = "";

    for (let i = 0; i < 3; i++) {
        let review = reviews[(currentIndex + i) % reviews.length];

        reviewContainer.innerHTML += `
            <div class="review-card">
                <div class="stars">${review.rating}</div>

                <p class="review-text">
                    "${review.message}"
                </p>

                <div class="customer">
                    <div class="avatar">${review.initial}</div>

                    <div>
                        <h3>${review.name}</h3>
                        <p>${review.role}</p>
                    </div>
                </div>
            </div>
        `;
    }
}

nextBtn.addEventListener("click", function() {
    currentIndex = (currentIndex + 1) % reviews.length;
    displayReviews();
});

prevBtn.addEventListener("click", function() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    displayReviews();
});

displayReviews();