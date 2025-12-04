// Toppings
const toppings = [
  { name: "Cheese", price: 20 },
  { name: "Bacon", price: 30 },
  { name: "Lettuce", price: 10 },
  { name: "Tomato", price: 15 }
];

// Select elements
const toppingsArea = document.getElementById("toppings");
const burgerList = document.getElementById("burger-list");
const priceSpan = document.getElementById("price");
const saveBtn = document.getElementById("save-btn");
const recommendations = document.getElementById("recommendations");
const orderHistory = document.getElementById("orderHistory");
const form = document.getElementById("burger-form");
const bunSelect = document.getElementById("bun");
const feedback = document.getElementById("form-feedback");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const welcomeMessage = document.getElementById("welcomeMessage");

let totalPrice = 0;
let currentToppings = [];
let orders = JSON.parse(sessionStorage.getItem("orders")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// Create topping buttons
toppings.forEach(topping => {
  const btn = document.createElement("button");
  btn.textContent = `${topping.name} (₹${topping.price})`;
  btn.addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = topping.name;
    burgerList.appendChild(li);
    currentToppings.push(topping.name);
    totalPrice += topping.price;
    priceSpan.textContent = totalPrice;
  });
  toppingsArea.appendChild(btn);
});

// Save combo
saveBtn.addEventListener("click", () => {
  if (currentToppings.length === 0) {
    feedback.textContent = "Add at least one topping to save!";
    feedback.style.color = "red";
    return;
  }
  const burger = { toppings: currentToppings, price: totalPrice };
  favorites.push(burger);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  showRecommendations();
  feedback.textContent = "Combo saved!";
  feedback.style.color = "green";
});

// Show recommendations
function showRecommendations() {
  recommendations.innerHTML = "";
  favorites.forEach((combo, index) => {
    const btn = document.createElement("button");
    btn.textContent = `${combo.toppings.join(" + ")} (₹${combo.price})`;
    btn.addEventListener("click", () => loadCombo(combo));
    recommendations.appendChild(btn);
  });
}

// Load combo
function loadCombo(combo) {
  burgerList.innerHTML = "";
  currentToppings = combo.toppings;
  totalPrice = combo.price;
  combo.toppings.forEach(topping => {
    const li = document.createElement("li");
    li.textContent = topping;
    burgerList.appendChild(li);
  });
  priceSpan.textContent = totalPrice;
  feedback.textContent = "Combo loaded!";
  feedback.style.color = "green";
}

// Form validation and real-time feedback
form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (bunSelect.value === "") {
    feedback.textContent = "Please select a bun before building your burger!";
    feedback.style.color = "red";
  } else {
    feedback.textContent = "Great choice! Building your burger...";
    feedback.style.color = "green";
    saveOrder();
  }
});

bunSelect.addEventListener("change", function() {
  if (bunSelect.value === "") {
    feedback.textContent = "Bun type is required.";
    feedback.style.color = "red";
  } else {
    feedback.textContent = "Looks good!";
    feedback.style.color = "green";
  }
});

// Login simulation
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = usernameInput.value.trim();
  if (username) {
    sessionStorage.setItem("username", username);
    welcomeMessage.textContent = `Welcome back, ${username}!`;
    renderHistory();
  }
});

// Save order
function saveOrder() {
  const username = sessionStorage.getItem("username") || "Guest";
  const burger = {
    bun: bunSelect.value,
    toppings: currentToppings,
    price: totalPrice
  };
  orders.push(burger);
  sessionStorage.setItem("orders", JSON.stringify(orders));
  renderHistory();
  feedback.textContent = "Order saved!";
  feedback.style.color = "green";
}

// Render order history
function renderHistory() {
  orderHistory.innerHTML = "";
  orders.forEach((o, i) => {
    const li = document.createElement("li");
    li.textContent = `Order ${i+1}: ${o.bun} bun with ${o.toppings.join(", ")} – ₹${o.price}`;
    orderHistory.appendChild(li);
  });
}

// On page load
showRecommendations();
renderHistory();
const savedUsername = sessionStorage.getItem("username");
if (savedUsername) {
  welcomeMessage.textContent = `Welcome back, ${savedUsername}!`;
}
