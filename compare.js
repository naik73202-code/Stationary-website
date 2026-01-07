const products = {
  pen: {
    name: "Ball Pen",
    price: "Rs. 120",
    category: "Pen",
    brand: "Dollar",
    image: "images/rollerballpen.jpg",
    description: "Smooth writing ball pen with comfortable grip and long-lasting ink."
  },
  notebook: {
    name: "Notebook",
    price: "Rs. 850",
    category: "Notebook",
    brand: "Oxford",
    image: "images/nootbook1.jpg",
    description: "Hardcover notebook with premium quality pages for daily use."
  }
};

function compareProduct1(key) {
  if (!products[key]) return;

  document.getElementById("img1").src = products[key].image;
  document.getElementById("price1").innerText = products[key].price;
  document.getElementById("category1").innerText = products[key].category;
  document.getElementById("brand1").innerText = products[key].brand;
  document.getElementById("description1").innerText = products[key].description;
}

function compareProduct2(key) {
  if (!products[key]) return;

  document.getElementById("img2").src = products[key].image;
  document.getElementById("price2").innerText = products[key].price;
  document.getElementById("category2").innerText = products[key].category;
  document.getElementById("brand2").innerText = products[key].brand;
  document.getElementById("description2").innerText = products[key].description;
}
