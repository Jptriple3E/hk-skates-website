
"use strict";

/* =========================================
   HK SKATES — WEBSITE FUNCTIONALITY
========================================= */

const WHATSAPP_NUMBER = "254710702023";

let cart = [];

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

const reviewForm = document.getElementById("reviewForm");
const reviewSubmit = document.getElementById("reviewSubmit");
const reviewStatus = document.getElementById("reviewStatus");


/* =========================================
   WHATSAPP
========================================= */

function openWhatsApp(message) {
  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.location.href = url;
}


/* =========================================
   MOBILE NAVIGATION
========================================= */

if (menuToggle && navigation) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}


/* =========================================
   CART OPEN AND CLOSE
========================================= */

function openShoppingCart() {
  if (!cartOverlay) return;

  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeShoppingCart() {
  if (!cartOverlay) return;

  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

if (cartTrigger) {
  cartTrigger.addEventListener("click", openShoppingCart);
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

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeShoppingCart();
  }
});


/* =========================================
   CONTINUE SHOPPING
========================================= */

const cartFooter = document.querySelector(".cart-footer");

if (cartFooter && cartCheckout) {
  const continueShopping = document.createElement("button");

  continueShopping.type = "button";
  continueShopping.className = "continue-shopping";
  continueShopping.textContent = "← CONTINUE SHOPPING";

  cartFooter.insertBefore(
    continueShopping,
    cartCheckout
  );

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


/* =========================================
   ADD PRODUCTS TO CART
========================================= */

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

    const originalHTML = button.innerHTML;

    button.innerHTML = "ADDED ✓";
    button.disabled = true;

    setTimeout(() => {
      button.innerHTML = originalHTML;
      button.disabled = false;
    }, 1000);
  });
});


/* =========================================
   UPDATE CART
========================================= */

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
      '<p class="empty-cart">Your bag is currently empty.</p>';

    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">

      <div>
        <strong>${escapeHTML(item.name)}</strong>

        <p style="margin-top:6px;font-size:11px;color:#777970;">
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


/* =========================================
   SAFE HTML TEXT
========================================= */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}


/* =========================================
   WHATSAPP CHECKOUT
========================================= */

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {

    if (cart.length === 0) {
      alert("Your bag is empty. Please add a product first.");
      return;
    }

    const products = cart.map(item =>
      `${item.name} x ${item.quantity}`
    ).join("\n");

    const message = `Hello HK SKATES!

I would like to enquire about these products:

${products}

Please confirm:

1. Product availability
2. Total price
3. Delivery options
4. Payment instructions

Thank you.`;

    openWhatsApp(message);
  });
}


/* =========================================
   SERVICE ENQUIRIES
========================================= */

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


/* =========================================
   PAYMENT CONFIRMATION
========================================= */

if (paymentEnquiry) {
  paymentEnquiry.addEventListener("click", () => {

    const message = `Hello HK SKATES!

I would like to confirm the payment details for my order.

The payment details I have are:

Business Number: 222111
Account Number: 702023

Please confirm:

1. The payment provider
2. Whether these account details are correct
3. The total amount I should pay
4. Any additional payment instructions

Thank you.`;

    openWhatsApp(message);
  });
}


/* =========================================
   CUSTOMER REVIEWS
   BACKEND NOT CONNECTED YET
========================================= */

if (reviewForm && reviewSubmit && reviewStatus) {

  reviewSubmit.disabled = true;

  reviewStatus.textContent =
    "Customer reviews will open once the secure review system is connected.";

  reviewForm.addEventListener("submit", event => {
    event.preventDefault();

    reviewStatus.textContent =
      "Review submissions are not available yet. Please check back soon.";
  });
}


/* =========================================
   COPYRIGHT YEAR
========================================= */

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   INITIALISE WEBSITE
========================================= */

updateCart();

console.log("HK SKATES website loaded successfully.");
.
