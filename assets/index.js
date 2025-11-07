//index page footer year automatic change
document.getElementById("year").textContent = new Date().getFullYear();


// 👉 shop page product card
const products = [
  {
    name: "Black Arabic Aura Watch",
    priceNew: "Rs.670",
    image: "assets/images/p1.jpeg"
  },
  {
    name: "Black Arabic Aura Watch",
    priceNew: "Rs.670",
    image: "assets/images/p1.jpeg"
  },
  {
    name: "Classic Wrist Watch",
    priceNew: "Rs.850",
    image: "assets/images/product1.jpg"
  },
  {
    name: "Tote Bag For Women Premium Quality",
    priceNew: "Rs.1,976",
    image: "assets/images/slider-1.jpg"
  },
  {
    name: "Tux Soft Pack Regular Tissue (550 sheets)",
    priceNew: "Rs.286",
    image: "assets/images/product3.jpg"
  }
];

const container = document.getElementById("auto-shop-container");

products.forEach((product) => {
  const card = document.createElement("div");
  card.classList.add("shop-product-card");

  const query = new URLSearchParams({
    name: product.name,
    price: product.priceNew,
    image: product.image
  }).toString();

  const link = `payment_method.html?${query}`;

  card.innerHTML = `
    <a href="${link}">
      <img src="${product.image}" alt="${product.name}">
    </a>
    <h3>${product.name}</h3>
    <div class="price">
      <span class="new">${product.priceNew}</span>
      <a href="${link}" class="buy-now-btn">Buy Now</a>
    </div>
  `;

  container.appendChild(card);
});


 
