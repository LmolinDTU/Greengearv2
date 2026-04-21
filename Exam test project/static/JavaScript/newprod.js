// Opretter en ny annonce
function createProduct(event) {
  event.preventDefault();

  if (!isLoggedIn()) {
    alert("Du skal være logget ind for at oprette en annonce.");
    window.location.href = "login.html";
    return;
  }

  let name = document.getElementById("productName").value;
  let price = document.getElementById("productPrice").value;
  let location = document.getElementById("productLocation").value;
  let category = document.getElementById("productCategory").value;
  let image = document.getElementById("productImage").value;
  let description = document.getElementById("productDescription").value;
  let message = document.getElementById("sellMessage");

  if (
    name === "" ||
    price === "" ||
    location === "" ||
    category === "" ||
    image === "" ||
    description === ""
  ) {
    message.textContent = "Du skal udfylde alle felter.";
    message.style.color = "red";
    return;
  }

  let products = getProducts();

  let newProduct = {
    id: Date.now(),
    name: name,
    price: price,
    location: location,
    category: category,
    image: image,
    description: description,
    seller: getCurrentUser()
  };

  products.push(newProduct);
  saveProducts(products);

  message.textContent = "Annonce oprettet!";
  message.style.color = "green";

  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productLocation").value = "";
  document.getElementById("productCategory").value = "";
  document.getElementById("productImage").value = "";
  document.getElementById("productDescription").value = "";
}
