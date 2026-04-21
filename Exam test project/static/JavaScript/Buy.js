console.log("Green Gear loaded");
// Henter alle produkter
function getProducts() {
  let products = localStorage.getItem("products");

  if (products) {
    return JSON.parse(products);
  }

  // Standard produkter hvis der ikke er nogen endnu
  let defaultProducts = [
    {
      id: 1,
      name: "North Face Dunjakke",
      price: "350",
      location: "København",
      category: "Jakker",
      image: "jacket.jpg",
      description: "Varm og god dunjakke til vinter og outdoor ture.",
      seller: "Markus"
    },
    {
      id: 2,
      name: "Fjällräven Bukser",
      price: "400",
      location: "Aarhus",
      category: "Bukser",
      image: "pants.jpg",
      description: "Slidstærke outdoor bukser i god stand.",
      seller: "Lasse"
    },
    {
      id: 3,
      name: "Trangia Stormkøkken",
      price: "250",
      location: "Odense",
      category: "Madlavning",
      image: "cooking.jpg",
      description: "Perfekt til madlavning på tur.",
      seller: "Emma"
    },
    {
      id: 4,
      name: "Vandrerygsæk 45L",
      price: "600",
      location: "Aalborg",
      category: "Rygsække",
      image: "taske.jpg",
      description: "Stor rygsæk med god plads til længere ture.",
      seller: "Oliver"
    }
  ];

  localStorage.setItem("products", JSON.stringify(defaultProducts));
  return defaultProducts;
}

// Sender brugeren til checkout
function goToCheckout(productId) {
  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at købe noget.");
    window.location.href = "login.html";
    return;
  }

  window.location.href = "checkout.html?id=" + productId;
}

// Gennemfører købet
function completePurchase(event, productId) {
  event.preventDefault();

  let fullName = document.getElementById("fullName").value;
  let address = document.getElementById("address").value;
  let cardNumber = document.getElementById("cardNumber").value;
  let message = document.getElementById("checkoutMessage");

  if (fullName === "" || address === "" || cardNumber === "") {
    message.textContent = "Du skal udfylde alle felter.";
    message.style.color = "red";
    return;
  }

  let product = getProductById(productId);

  message.textContent = "Tak for dit køb af " + product.name + "!";
  message.style.color = "green";
}
