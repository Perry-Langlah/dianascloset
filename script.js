console.log("Diana's Closet script started");
const products = [
{
  name: "Elegant Casual Dress",
  price: 180,
  category: "Casual",
  image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
  sizes: ["S", "M", "L", "XL"]
},
{
  name: "Beautiful Party Dress",
  price: 250,
  category: "Party",
  image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
  sizes: ["S", "M", "L", "XL"]
},
{
  name: "African Print Dress",
  price: 200,
  category: "African",
  image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
  sizes: ["S", "M", "L", "XL"]
},
{
    name: "Elegant Formal Dress",
    price: 300,
    category: "Formal",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600",
    sizes: ["S", "M", "L", "XL"]
   }
];

function displayProducts(category = "All") {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  const filtered = category === "All"
  ? products
  : products.filter(p => p.category === category);

  filtered.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>GH₵${product.price}</p>

    <label>Choose size:</label>
    <select id="size-${index}">
    <option value="">Select size</option>
    ${product.sizes.map(size =>
      `<option value="${size}">${size}</option>`
    ).join("")}
    </select>

    <label>Quantity:</label>
    <input type="number" id="qty-${index}" value="1" min="1">

    
    <button onclick="addToCart(
      '${product.code || "No code"}',
      '${product.name}',
      ${product.price},
      '${product.image}',
      'size-${index}',
      'qty-${index}'
    )">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}

function filterProducts(category) {
  displayProducts(category);
}

displayProducts();

let cart = [];


function addToCart(code, name, price, image, sizeId, qtyId) {

  let size = document.getElementById(sizeId).value;
  let quantity = Number(document.getElementById(qtyId).value);

  if (size === "") {
    alert("Please select your dress size!");
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    alert("Please enter a valid quantity!");
    return;
  }

  cart.push({
    code: code,
    name: name,
    price: price,
    image: image,
    size: size,
    quantity: quantity
});

  updateCart();

  alert("Your dress has been added to the cart!");
}


function updateCart() {

  let items = document.getElementById("cart-items");
  let count = document.getElementById("cart-count");
  let totalDisplay = document.getElementById("cart-total");

  items.innerHTML = "";

  let total = 0;
  let totalItems = 0;

  cart.forEach(function(item, index) {

    let subtotal = item.price * item.quantity;

    total += subtotal;
    totalItems += item.quantity;

    let li = document.createElement("li");

    li.textContent =
    item.name +
    " | Size: " + item.size +
    " | Quantity: " + item.quantity +
    " | GH₵" + subtotal;

    items.appendChild(li);
  });

  count.textContent = totalItems;
  totalDisplay.textContent = total.toFixed(2);
}

function orderOnWhatsApp() {

  if (cart.length === 0) {
    alert("Your shopping cart is empty!");
    return;
  }

  let phoneNumber = "233246416672";

  let message = "Hello Diana's Closet! I would like to place an order:\n\n";

  let total = 0;

  cart.forEach(function(item, index) {

    let subtotal = item.price * item.quantity;
    total += subtotal;

    message +=
  (index + 1) + ". " + item.name +
  "\nProduct Code: " + item.code +
"\nDress Photo: " + item.image +
"\nSize: " + item.size +
  "\nQuantity: " + item.quantity +
  "\nSubtotal: GH₵" + subtotal + "\n\n";
  });

  message += "Total: GH₵" + total;

  let deliveryMethod =
    document.getElementById("delivery-method").value;

  if (deliveryMethod === "") {
    alert("Please choose delivery or pickup!");
    return;
  }

  message += "\nDelivery preference: " + deliveryMethod;

  let customerName =
    document.getElementById("customer-name").value.trim();

  let customerPhone =
    document.getElementById("customer-phone").value.trim();

  let customerAddress =
    document.getElementById("customer-address").value.trim();

  if (customerName === "" || customerPhone === "") {
    alert("Please enter your name and phone number!");
    return;
  }

  if (deliveryMethod === "Home Delivery" &&
      customerAddress === "") {
    alert("Please enter your delivery address!");
    return;
  }

  message += "\nCustomer Name: " + customerName;
  message += "\nCustomer Phone: " + customerPhone;

  if (deliveryMethod === "Home Delivery") {
    message += "\nDelivery Address: " + customerAddress;
  }

  message += "\n\nPlease let me know how to complete my payment.";

  let whatsappURL =
    "https://wa.me/" + phoneNumber +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
}


 
