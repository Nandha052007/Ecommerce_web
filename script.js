// ===== Popup Forms =====
function openForm(id) {
  document.getElementById(id).classList.remove("hidden");
}
function closeForm(id) {
  document.getElementById(id).classList.add("hidden");
}

// ===== Registration Validation =====
document.getElementById("register").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = regName.value, email = regEmail.value, pass = regPassword.value, conf = regConfirm.value;
  if (!name || !email || !pass || !conf) regMsg.textContent = "All fields required!";
  else if (pass !== conf) regMsg.textContent = "Passwords do not match!";
  else regMsg.textContent = "Registration successful!";
});

// ===== Login Validation =====
document.getElementById("login").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = loginEmail.value, pass = loginPassword.value;
  if (!email || !pass) loginMsg.textContent = "Please fill in all fields!";
  else loginMsg.textContent = "Login successful!";
});

// ===== Cart and Wishlist =====
let cart = [];
let wishlist = [];

function addToCart(item) {
  cart.push(item);
  updateList("cartList", cart);
}
function addToWishlist(item) {
  wishlist.push(item);
  updateList("wishlistList", wishlist);
}

function updateList(id, list) {
  const ul = document.getElementById(id);
  ul.innerHTML = "";
  list.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

// ===== Side Panel Toggle =====
function togglePanel(id) {
  const panel = document.getElementById(id);
  panel.classList.toggle("active");
}

// ===== Reviews Section =====
document.getElementById("reviewForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("reviewName").value;
  const text = document.getElementById("reviewText").value;
  const list = document.getElementById("reviewList");
  const li = document.createElement("li");
  li.innerHTML = `<strong>${name}</strong>: ${text}`;
  list.appendChild(li);
  document.getElementById("reviewForm").reset();
});

// ===== Report Section =====
document.getElementById("reportForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("reportMsg").textContent =
    "✅ Your issue has been submitted. Our team will reach out soon!";
  this.reset();
});
