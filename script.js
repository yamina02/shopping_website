function searchWebsite() {

    let searchText = document.getElementById("searchInput").value.toLowerCase().trim();

    let cards = document.querySelectorAll(".shop-card");

    cards.forEach(function(card) {

        let websiteName = card.querySelector("h3").innerText.toLowerCase();

        if (websiteName.includes(searchText) || searchText === "") {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}