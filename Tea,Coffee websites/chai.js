    document.addEventListener("DOMContentLoaded", function () {
        const searchInput = document.getElementById("if");
        const cards = document.querySelectorAll(".card");

        searchInput.addEventListener("input", function () {
            const searchTerm = searchInput.value.toLowerCase();

            cards.forEach(card => {
                const title = card.querySelector("h3").textContent.toLowerCase();
                if (title.includes(searchTerm)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
