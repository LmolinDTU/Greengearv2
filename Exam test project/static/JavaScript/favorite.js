// Hver bruger får sin egen favorit-liste
function getFavoritesKey() {
  let user = getCurrentUser();
  return "favorites_" + user;
}

// Henter favoritter for den bruger der er logget ind
function getFavorites() {
  if (!isLoggedIn()) {
    return [];
  }

  let favorites = localStorage.getItem(getFavoritesKey());

  if (favorites) {
    return JSON.parse(favorites);
  }

  return [];
}

// Gemmer favoritter
function saveFavorites(favorites) {
  if (!isLoggedIn()) return;
  localStorage.setItem(getFavoritesKey(), JSON.stringify(favorites));
}

// Tilføj eller fjern favorit
function toggleFavorite(productId) {
  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at gemme favoritter.");
    window.location.href = "login.html";
    return;
  }

  let favorites = getFavorites();

  if (favorites.includes(productId)) {
    favorites = favorites.filter(id => id !== productId);
    saveFavorites(favorites);
    alert("Produktet er fjernet fra favoritter.");
  } else {
    favorites.push(productId);
    saveFavorites(favorites);
    alert("Produktet er tilføjet til favoritter.");
  }

  loadSingleProduct();
}

// Fjerner favorit fra favoritsiden
function removeFavorite(productId) {
  if (!isLoggedIn()) return;

  let favorites = getFavorites();
  favorites = favorites.filter(id => id !== productId);

  saveFavorites(favorites);
  loadFavoritesPage();
}