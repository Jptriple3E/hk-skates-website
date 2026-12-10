
const WHATSAPP_NUMBER = "254710702023";

let cart = [];

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const cartTrigger = document.getElementById("cartTrigger");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const checkoutButton = document.getElementById("checkoutButton");

// MOBILE MENU

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// CART OPEN/CLOSE

cartTrigger.addEventListener("click", () => {
  cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) {
    cartOverlay.classList.remove("active");
  }
});

// ADD PRODUCTS

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;

    const existing = cart.find(item => item.name === product);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name: product,
        quantity: 1
      });
    }

    updateCart();

    const originalText = button.textContent;

    button.textContent = "ADDED ✓";

    setTimeout(() => {
      button.textContent = originalText;
    }, 1200);
  });
});

// UPDATE CART

function updateCart() {
  const total = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  cartCount.textContent = total;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your shopping bag is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div>
        <strong>${escapeHTML(item.name)}</strong>
        <p style="color:#9ba8b8;margin-top:6px;font-size:11px">
          Quantity: ${item.quantity}
        </p>
      </div>

      <button
        class="remove-item"
        data-index="${index}">
        REMOVE
      </button>
    </div>
  `).join("");

  document.querySelectorAll(".remove-item").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      cart.splice(index, 1);
      updateCart();
    });
  });
}

// SAFE TEXT

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// WHATSAPP CHECKOUT

checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add a product to your bag first.");
    return;
  }

  const products = cart.map(item =>
    `${item.name} x ${item.quantity}`
  ).join("\n");

  const message =
`Hello HK SKATES!

I would like to enquire about these products:

${products}

Please confirm availability, prices and delivery options.

Thank you.`;

  openWhatsApp(message);
});

// SERVICE ENQUIRIES

document.querySelectorAll("[data-service]").forEach(button => {
  button.addEventListener("click", () => {
    const service = button.dataset.service;

    const message =
`Hello HK SKATES!

I am interested in your ${service} service.

Please share more information, pricing and availability.

Thank you.`;

    openWhatsApp(message);
  });
});

// PAYMENT ENQUIRY

document.getElementById("paymentEnquiry")
  .addEventListener("click", () => {

    const message =
`Hello HK SKATES!

I would like to confirm the payment details for my order.

Please confirm the payment provider, total amount and payment instructions.

Thank you.`;

    openWhatsApp(message);
  });

// WHATSAPP FUNCTION

function openWhatsApp(message) {
  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

// COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// INITIAL CART

updateCart();
