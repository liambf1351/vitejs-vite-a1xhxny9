// Subscribe Form
document.addEventListener("DOMContentLoaded", function () {
  const subscribeForm = document.getElementById("subscribeForm");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email").value;
      if (email) {
        alert(`Thank you for subscribing, ${email}!`);
        subscribeForm.reset();
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("contactEmail").value;
      const message = document.getElementById("message").value;

      const contactData = {
        name,
        email,
        message,
      };

      localStorage.setItem("contactSubmission", JSON.stringify(contactData));
      alert(`Thank you for your message, ${name}!`);
      contactForm.reset();
    });
  }

  const reviewForm = document.getElementById("reviewForm");
  const reviewList = document.getElementById("reviewList");

  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const reviewer = document.getElementById("reviewer").value;
      const reviewText = document.getElementById("reviewText").value;
      const review = `${reviewer}: ${reviewText}`;

      const reviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      reviews.push(review);
      localStorage.setItem("reviews", JSON.stringify(reviews));

      displayReviews();
      reviewForm.reset();
    });

    function displayReviews() {
      reviewList.innerHTML = "";
      const storedReviews = JSON.parse(localStorage.getItem("reviews") || "[]");
      storedReviews.forEach((r) => {
        const li = document.createElement("li");
        li.textContent = r;
        reviewList.appendChild(li);
      });
    }

    displayReviews();
  }
});

// Shopping Cart
function addToCart(item) {
  let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
  cart.push(item);
  sessionStorage.setItem("cart", JSON.stringify(cart));
  alert(`${item} added to cart`);
}

function viewCart() {
  const modal = document.getElementById("cartModal");
  const list = document.getElementById("cartItems");
  list.innerHTML = "";
  const cart = JSON.parse(sessionStorage.getItem("cart")) || [];
  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  modal.style.display = "block";
}

function closeCart() {
  const modal = document.getElementById("cartModal");
  modal.style.display = "none";
}

function clearCart() {
  sessionStorage.removeItem("cart");
  alert("Cart is cleared!");
  closeCart();
}

function processOrder() {
  const cart = sessionStorage.getItem("cart");
  if (cart) {
    alert("Thank you for your order!");
    sessionStorage.removeItem("cart");
    closeCart();
  } else {
    alert("Your cart is empty.");
  }
}
