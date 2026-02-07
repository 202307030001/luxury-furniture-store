const productGrid = document.getElementById("product-grid");

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "product-card";

  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <p>₹${product.price.toLocaleString()}</p>
      <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
    </div>
  `;

  productGrid.appendChild(card);
});
