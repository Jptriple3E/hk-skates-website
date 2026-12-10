
"use strict";

// ==========================================
// HK SKATES - WEBSITE FUNCTIONALITY
// ==========================================

const WHATSAPP_NUMBER = "254710702023";

let cart = [];

// ==========================================
// GET WEBSITE ELEMENTS
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

const cartTrigger = document.getElementById("cartTrigger");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartCheckout = document.getElementById("cartCheckout");

const paymentEnquiry = document.getElementById("paymentEnquiry");
const currentYear = document.getElementById("currentYear");

// ==========================================
// WHATSAPP FUNCTION
// ==========================================

function openWhatsApp(message) {
  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.location.href = url;
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
    });
  });
}

// ==========================================
// OPEN CART
// ==========================================

if (cartTrigger && cartOverlay) {
  cartTrigger.addEventListener("click", () => {
    cartOverlay.classList.add("active");
  });
}

// ==========================================
// CLOSE CART
// ==========================================

function closeShoppingCart() {
  if (cartOverlay) {
    cartOverlay.classList.remove("active");
  }
}

if (cartClose) {
  cartClose.addEventListener("click", closeShoppingCart);
}

if (cartOverlay) {
  cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
      closeShoppingCart();
    }
  });
}

// CLOSE CART WITH ESCAPE KEY

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeShoppingCart();
  }
});

// ==========================================
// CONTINUE SHOPPING BUTTON
// ==========================================

const cartFooter = document.querySelector(".cart-footer");

if (cartFooter && cartCheckout) {
  const continueShopping = document.createElement("button");

  continueShopping.type = "button";
  continueShopping.className = "btn btn-outline";
  continueShopping.textContent = "CONTINUE SHOPPING";
  continueShopping.style.width = "100%";
  continueShopping.style.marginBottom = "12px";

  cartFooter.insertBefore(continueShopping, cartCheckout);

  continueShopping.addEventListener("click", () => {
    closeShoppingCart();

    const shopSection = document.getElementById("shop");

    if (shopSection) {
      shopSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
}

// ==========================================
// ADD PRODUCTS TO CART
// ==========================================

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;

    if (!product) return;

    const existingProduct = cart.find(
      item => item.name === product
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        name: product,
        quantity: 1
      });
    }

    updateCart();

    const originalText = button.textContent;

    button.textContent = "ADDED ✓";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1000);
  });
});

// ==========================================
// UPDATE CART DISPLAY
// ==========================================

function updateCart() {
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your cart is currently empty.</p>';

    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">

      <div>
        <strong>${escapeHTML(item.name)}</strong>

        <p style="color:#9ba8b8;margin-top:6px;font-size:12px;">
          Quantity: ${item.quantity}
        </p>
      </div>

      <button
        type="button"
        class="remove-item"
        data-index="${index}">
        REMOVE
      </button>

    </div>
  `).join("");

  cartItems.querySelectorAll(".remove-item").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);

      if (
        Number.isInteger(index) &&
        index >= 0 &&
        index < cart.length
      ) {
        cart.splice(index, 1);
        updateCart();
      }
    });
  });
}

// ==========================================
// SAFE TEXT DISPLAY
// ==========================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// ==========================================
// WHATSAPP CHECKOUT
// ==========================================

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty. Please add a product first.");
      return;
    }

    const products = cart.map(item =>
      `${item.name} x ${item.quantity}`
    ).join("\n");

    const message = `Hello HK SKATES!

I would like to enquire about these products:

${products}

Please confirm:
- Product availability
- Prices
- Delivery options

Thank you.`;

    openWhatsApp(message);
  });
}

// ==========================================
// SERVICE ENQUIRIES
// ==========================================

document.querySelectorAll("[data-service]").forEach(button => {
  button.addEventListener("click", () => {
    const service = button.dataset.service;

    if (!service) return;

    const message = `Hello HK SKATES!

I am interested in your ${service} service.

Please share more information, pricing and availability.

Thank you.`;

    openWhatsApp(message);
  });
});

// ==========================================
// PAYMENT ENQUIRY
// ==========================================

if (paymentEnquiry) {
  paymentEnquiry.addEventListener("click", () => {

    const message = `Hello HK SKATES!

I would like to confirm the payment details for my order.

The payment details I have are:

Business Number: 222111
Account Number: 702023

Please confirm that these details are correct, the payment provider, and the total amount I should pay.

Thank you.`;

    openWhatsApp(message);
  });
}

// ==========================================
// COPYRIGHT YEAR
// ==========================================

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ==========================================
// INITIALISE WEBSITE
// ==========================================

updateCart();

console.log("HK SKATES website functionality loaded successfully.");
