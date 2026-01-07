document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const cards = document.querySelectorAll(".card");

  // create error message element
  const errorMsg = document.createElement("p");
  errorMsg.innerText = "Wrong product name typed";
  errorMsg.style.color = "red";
  errorMsg.style.textAlign = "center";
  errorMsg.style.display = "none";
  errorMsg.style.marginTop = "20px";

  // add error message after search box
  document.querySelector(".search-box").appendChild(errorMsg);

  function filterProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();
    let matchFound = false;

    cards.forEach(card => {
      const title = card.querySelector("h3").innerText.toLowerCase();
      const description = card.querySelector("p").innerText.toLowerCase();

      if (title.includes(searchValue) || description.includes(searchValue)) {
        card.style.display = "block";
        matchFound = true;
      } else {
        card.style.display = "none";
      }
    });

    // show or hide error message
    if (!matchFound && searchValue !== "") {
      errorMsg.style.display = "block";
    } else {
      errorMsg.style.display = "none";
    }
  }

  searchBtn.addEventListener("click", filterProducts);
  searchInput.addEventListener("keyup", filterProducts);
});
