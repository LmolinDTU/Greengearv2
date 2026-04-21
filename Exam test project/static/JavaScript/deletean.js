// Viser brugerens egne annoncer
function loadMyAdsPage() {
  let container = document.getElementById("myAdsContainer");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p>Du skal være logget ind for at se dine annoncer.</p>";
    return;
  }

  let currentUser = getCurrentUser();
  let products = getProducts();
  let myProducts = products.filter(product => product.seller === currentUser);

  container.innerHTML = "";

  if (myProducts.length === 0) {
    container.innerHTML = "<p>Du har ingen annoncer endnu.</p>";
    return;
  }

  myProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="price">${product.price} kr.</p>
          <p>${product.category}</p>
          <p class="location">📍 ${product.location}</p>
          <a href="product.html?id=${product.id}" class="card-btn">Se annonce</a>
          <button class="remove-btn" onclick="deleteProduct(${product.id})">Slet annonce</button>
        </div>
      </div>
    `;
  });
}

// Sletter annonce
function deleteProduct(productId) {
  if (!isLoggedIn()) return;

  let product = getProductById(productId);

  if (!product) {
    alert("Annonce ikke fundet.");
    return;
  }

  if (product.seller !== getCurrentUser()) {
    alert("Du kan kun slette dine egne annoncer.");
    return;
  }

  let products = getProducts().filter(product => product.id !== productId);
  saveProducts(products);

  removeProductFromAllFavorites(productId);

  alert("Annonce slettet.");
  loadMyAdsPage();
}

// Fjerner slettet annonce fra alle favoritlister
function removeProductFromAllFavorites(productId) {
  let keys = Object.keys(localStorage);

  keys.forEach(key => {
    if (key.startsWith("favorites_")) {
      let favorites = JSON.parse(localStorage.getItem(key)) || [];
      favorites = favorites.filter(id => id !== productId);
      localStorage.setItem(key, JSON.stringify(favorites));
    }
  });
}