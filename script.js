
const letsgobtn = document.getElementById("letsgo-btn");
if (letsgobtn) {
    letsgobtn.onclick = function() {
        window.location.href = "page1.html";
    };
}

const nextbtn = document.getElementById("next-btn");
if (nextbtn) {
    nextbtn.onclick = function() {
        window.location.href = "page2.html";
    };
}
function searchMovie() {
  let input = document.getElementById("searchBar").value.toLowerCase();
  let cards = document.querySelectorAll(".movie-card");

  cards.forEach(card => {
    let title = card.querySelector(".movietitle").textContent.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}