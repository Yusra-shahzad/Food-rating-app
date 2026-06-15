function showRating() {

    let food = document.getElementById("foodInput").value.trim();
    let rating = Number(document.getElementById("ratingInput").value);

    let foodName = document.getElementById("foodName");
    let stars = document.getElementById("stars");
    let message = document.getElementById("message");
    let image = document.getElementById("foodImage");

    foodName.innerText = food;

    stars.innerHTML = "⭐".repeat(rating);

    let foodImages = {
        burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        pizza: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
        biryani: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=600",
        shawarma: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600",
        fries: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600",
        sandwich: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    };

    image.src =
        foodImages[food.toLowerCase()] ||
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600";

    if (rating === 5) {
        message.innerText = "🤩 Excellent Choice!";
    }
    else if (rating === 4) {
        message.innerText = "😋 Very Tasty!";
    }
    else if (rating === 3) {
        message.innerText = "🙂 Good Food!";
    }
    else if (rating === 2) {
        message.innerText = "😐 Average Taste!";
    }
    else if (rating === 1) {
        message.innerText = "😔 Needs Improvement!";
    }
    else {
        message.innerText = "⚠️ Please enter a rating between 1 till 5.";
    }
}