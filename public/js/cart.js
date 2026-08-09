"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const addToCartForm = document.querySelector("#cart-form");
  const cartCount = document.querySelector("#cart-count");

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

  if (!addToCartForm) {
    return;
  }

  addToCartForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(addToCartForm);

    const productId = formData.get("product_id");
    const quantity = Number(formData.get("quantity"));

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

      // Xu ly loi
      if (!response.ok || !data.success) {
        alert(data.message || "Cannot add product to cart.");
        return;
      }

      // Cap nhat so luong tren navbar
      if (cartCount) {
        cartCount.textContent = data.cartCount;
      }

      // Thong bao thanh cong
      alert("Product added to cart.");
    } catch (error) {
      console.error("Add to cart error:", error);

      alert("Something went wrong. Please try again.");
    }
  });
});
