console.log("Green Gear loaded");




// Indlæser alle produkter på buy.html
function loadProductsPage() {
  let container = document.getElementById("productsContainer");
  if (!container) return;

  let products = getProducts();

  let searchInput = document.getElementById("searchInput");
  let searchText = "";

  if (searchInput) {
    searchText = searchInput.value.toLowerCase();
  }

  // Henter kategori fra URL
  let params = new URLSearchParams(window.location.search);
  let selectedCategory = params.get("category");

  let filteredProducts = products.filter(product => {
    let matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.location.toLowerCase().includes(searchText);

    let matchesCategory =
      !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  container.innerHTML = "";

  if (filteredProducts.length === 0) {
    container.innerHTML = "<p>Ingen annoncer fundet.</p>";
    return;
  }

  filteredProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="price">${product.price} kr.</p>
          <p>${product.category}</p>
          <p class="location">📍 ${product.location}</p>
          <a href="product.html?id=${product.id}" class="card-btn">Se annonce</a>
        </div>
      </div>
    `;
  });
}

// Indlæser én annonce på product.html
function loadSingleProduct() {
  let container = document.getElementById("singleProductContainer");
  if (!container) return;

  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let product = getProductById(productId);

  if (!product) {
    container.innerHTML = "<p>Annonce ikke fundet.</p>";
    return;
  }

  let favoriteButtonText = "Tilføj til favorit";

  if (isLoggedIn() && getFavorites().includes(product.id)) {
    favoriteButtonText = "Fjern fra favorit";
  }

  container.innerHTML = `
    <div class="single-product-card">
      <img src="${product.image}" alt="${product.name}" class="single-product-image">
      <div class="single-product-info">
        <h1>${product.name}</h1>
        <p class="price">${product.price} kr.</p>
        <p><strong>Kategori:</strong> ${product.category}</p>
        <p><strong>By:</strong> ${product.location}</p>
        <p><strong>Sælger:</strong> ${product.seller}</p>
        <p><strong>Beskrivelse:</strong> ${product.description}</p>

        <div class="single-product-buttons">
          <button class="login-btn" onclick="goToCheckout(${product.id})">Køb</button>
          <button class="secondary-btn" onclick="toggleFavorite(${product.id})">${favoriteButtonText}</button>
        </div>
      </div>
    </div>
  `;
}

// Indlæser favoritter
function loadFavoritesPage() {
  let container = document.getElementById("favoritesContainer");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p>Du skal være logget ind for at se favoritter.</p>";
    return;
  }

  let favorites = getFavorites();
  let products = getProducts();
  let favoriteProducts = products.filter(product => favorites.includes(product.id));

  container.innerHTML = "";

  if (favoriteProducts.length === 0) {
    container.innerHTML = "<p>Du har ingen favoritter endnu.</p>";
    return;
  }

  favoriteProducts.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="price">${product.price} kr.</p>
          <p class="location">📍 ${product.location}</p>
          <a href="product.html?id=${product.id}" class="card-btn">Se annonce</a>
          <button class="remove-btn" onclick="removeFavorite(${product.id})">Fjern favorit</button>
        </div>
      </div>
    `;
  });
}

// Indlæser checkout-side
function loadCheckoutPage() {
  let container = document.getElementById("checkoutContainer");
  if (!container) return;

  if (!isLoggedIn()) {
    container.innerHTML = "<p>Du skal være logget ind for at købe noget.</p>";
    return;
  }

  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let product = getProductById(productId);

  if (!product) {
    container.innerHTML = "<p>Produkt ikke fundet.</p>";
    return;
  }

  container.innerHTML = `
    <div class="checkout-card">
      <h1>Checkout</h1>
      <div class="checkout-product">
        <img src="${product.image}" alt="${product.name}" class="checkout-image">
        <div>
          <h2>${product.name}</h2>
          <p class="price">${product.price} kr.</p>
          <p><strong>Sælger:</strong> ${product.seller}</p>
          <p><strong>By:</strong> ${product.location}</p>
        </div>
      </div>

      <form onsubmit="completePurchase(event, ${product.id})" class="checkout-form">
        <label for="fullName">Fulde navn</label>
        <input type="text" id="fullName" placeholder="Skriv dit navn">

        <label for="address">Adresse</label>
        <input type="text" id="address" placeholder="Skriv din adresse">

        <label for="cardNumber">Kortnummer</label>
        <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456">

        <button type="submit" class="login-btn">Bekræft køb</button>
      </form>

      <p id="checkoutMessage"></p>
    </div>
  `;
}