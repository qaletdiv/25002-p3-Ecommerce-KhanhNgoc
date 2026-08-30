"use strict";

const resetCartQuantities = () => {
  const quantityInputs = document.querySelectorAll(
    '.cart-item input[name="quantity"]'
  );

  quantityInputs.forEach((input) => {
    const savedQuantity = input.dataset.quantity;

    if (savedQuantity !== undefined) {
      input.value = savedQuantity;
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.querySelector("#cart-count");

  resetCartQuantities();

  const quantityInput = document.querySelector("#quantity");
  const minusButton = document.querySelector("#quantity-minus");
  const plusButton = document.querySelector("#quantity-plus");

  if (minusButton && quantityInput) {
    minusButton.addEventListener("click", () => {
      let quantity = Number(quantityInput.value);
      const min = Number(quantityInput.min) || 1;

      if (quantity > min) {
        quantityInput.value = quantity - 1;
      }
    });
  }

  if (plusButton && quantityInput) {
    plusButton.addEventListener("click", () => {
      let quantity = Number(quantityInput.value);
      const max = Number(quantityInput.max);

      if (!max || quantity < max) {
        quantityInput.value = quantity + 1;
      }
    });
  }

  const addToCartForms = document.querySelectorAll(".add-to-cart-form");

  addToCartForms.forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const formData = new FormData(form);

      const productId = formData.get("product_id");
      const quantity = Number(formData.get("quantity")) || 1;

      try {
        const response = await fetch("/cart/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: productId,
            quantity: quantity,
          }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          alert(data.message || "Cannot add product to cart.");
          return;
        }

        if (cartCount) {
          cartCount.textContent = data.cartCount;
        }

        alert("Product added to cart.");
      } catch (error) {
        console.error("Add to cart error:", error);
        alert("Something went wrong. Please try again.");
      }
    });
  });
});

window.addEventListener("pageshow", () => {
  resetCartQuantities();
});
