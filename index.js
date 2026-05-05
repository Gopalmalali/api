const container = document.getElementById("productContainer");

fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    container.innerHTML = data.map(product => `
      <div class="card">
        <img src="${product.image}" alt="${product.title}" />
        <div class="title">${product.title}</div>
        <div class="desc">${product.description.substring(0, 80)}...</div>
        <div class="price">$${product.price}</div>
      </div>
    `).join("");
  })
  .catch(err => console.log(err));