// Gemmer alle produkter
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// Finder ét produkt ud fra id
function getProductById(productId) {
  let products = getProducts();
  return products.find(product => product.id == productId);
}

// Tjekker om man må gå til sælg-siden
function checkSellAccess() {
  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at sælge noget.");
    window.location.href = "login.html";
  }
}