// Welcome Message
console.log("Welcome to Discover Iraq!");

// Make Governorate Cards Clickable
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.style.cursor = "pointer";

    card.addEventListener("click", function() {

        const governorate = this.querySelector("h3").textContent;

        window.location.href =
            "governorate.html?name=" +
            encodeURIComponent(governorate);

    });
});
