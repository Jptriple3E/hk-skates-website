
"use strict";

/* =====================================
   HK SKATES — MAIN WEBSITE SCRIPT
===================================== */

const WHATSAPP_NUMBER = "254710702023";
const REVIEW_API = "https://hk-skates-reviews-api.emmanueleboh219.workers.dev";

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


/* WHATSAPP */

function openWhatsApp(message) {
  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.location.href = url;
}


/* MOBILE NAVIGATION */

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}


/* CART OPEN AND CLOSE */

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
  cartOverlay.addEventListener("click", function (event) {
    if (event.target === cartOverlay) {
      closeShoppingCart();
    }
  });
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeShoppingCart();
  }
});


/* CONTINUE SHOPPING */

const cartFooter = document.querySelector(".cart-footer");

if (cartFooter && cartCheckout) {
  const continueShopping = document.createElement("button");

  continueShopping.type = "button";
  continueShopping.className = "continue-shopping";
  continueShopping.textContent = "← CONTINUE SHOPPING";

  cartFooter.insertBefore(continueShopping, cartCheckout);

  continueShopping.addEventListener("click", function () {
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


/* ADD PRODUCTS TO BAG */

document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const product = button.getAttribute("data-product");

    if (!product) return;

    const existingProduct = cart.find(function (item) {
      return item.name === product;
    });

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

    button.textContent = "ADDED ✓";
    button.disabled = true;

    setTimeout(function () {
      button.innerHTML = originalHTML;
      button.disabled = false;
    }, 900);
  });
});


/* UPDATE BAG */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[char];
  });
}

function updateCart() {
  const totalQuantity = cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  if (cartCount) {
    cartCount.textContent = totalQuantity;
  }

  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your bag is currently empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(function (item, index) {
    return `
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
    `;
  }).join("");

  cartItems.querySelectorAll(".remove-item").forEach(function (button) {
    button.addEventListener("click", function () {
      const index = Number(button.getAttribute("data-index"));

      if (Number.isInteger(index) && index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        updateCart();
      }
    });
  });
}


/* WHATSAPP CHECKOUT */

if (cartCheckout) {
  cartCheckout.addEventListener("click", function () {
    if (cart.length === 0) {
      alert("Your bag is empty. Please add a product first.");
      return;
    }

    const products = cart.map(function (item) {
      return item.name + " x " + item.quantity;
    }).join("\n");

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


/* SERVICE ENQUIRIES */

document.querySelectorAll("[data-service]").forEach(function (button) {
  button.addEventListener("click", function () {
    const service = button.getAttribute("data-service");

    if (!service) return;

    const message = `Hello HK SKATES!

I am interested in your ${service} service.

Please share more information, pricing and availability.

Thank you.`;

    openWhatsApp(message);
  });
});


/* PAYMENT CONFIRMATION */

if (paymentEnquiry) {
  paymentEnquiry.addEventListener("click", function () {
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


/* CUSTOMER REVIEWS */

if (reviewForm && reviewSubmit && reviewStatus) {
  reviewSubmit.disabled = false;

  reviewStatus.textContent =
    "Your review will be checked by HK SKATES before it appears publicly.";

  reviewForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!reviewForm.reportValidity()) return;

    const formData = new FormData(reviewForm);

    const review = {
      name: String(formData.get("name") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      rating: Number(formData.get("rating")),
      message: String(formData.get("message") || "").trim()
    };

    reviewSubmit.disabled = true;
    reviewSubmit.textContent = "SENDING...";
    reviewStatus.textContent = "Submitting your review securely...";

    try {
      const response = await fetch(REVIEW_API + "/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(review)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Your review could not be submitted."
        );
      }

      reviewForm.reset();

      reviewStatus.textContent =
        "Thank you! Your review has been received and is awaiting approval.";

      reviewStatus.style.color = "#267347";

    } catch (error) {
      reviewStatus.textContent =
        error.message ||
        "We couldn't submit your review. Please try again.";

      reviewStatus.style.color = "#b33a32";

    } finally {
      reviewSubmit.disabled = false;
      reviewSubmit.innerHTML = 'SUBMIT REVIEW <span>↗</span>';
    }
  });
}


/* COPYRIGHT YEAR */

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* INITIALISE */

updateCart();

console.log("HK SKATES website loaded successfully.");
