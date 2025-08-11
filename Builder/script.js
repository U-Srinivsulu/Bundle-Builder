const addButtons = document.querySelectorAll(".add-btn");
const selectedList = document.querySelector(".selected-list");
const progressFill = document.querySelector(".progress-fill");
const progressText = document.querySelector(".progress-text");
const subtotalEl = document.querySelector(".subtotal");
const discountEl = document.querySelector(".discount");
const totalEl = document.querySelector(".total");
const ctaBtn = document.querySelector(".cta-btn");

let selectedProducts = [];
const discountThreshold = 3;
const discountRate = 0.3;

addButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".product-card");
    const id = card.dataset.id;

    if (selectedProducts.some(prod => prod.id === id)) {
      // Remove product
      selectedProducts = selectedProducts.filter(prod => prod.id !== id);
      btn.textContent = "Add to Bundle";
      btn.classList.remove("active");
    } else {
      // Add product
      const product = {
        id,
        name: card.dataset.name,
        price: parseFloat(card.dataset.price),
        image: card.dataset.image
      };
      selectedProducts.push(product);
      btn.textContent = "Remove";
      btn.classList.add("active");
    }

    updateSidebar();
  });
});

function updateSidebar() {
  // Update selected products list
  selectedList.innerHTML = "";
  selectedProducts.forEach(p => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${p.image}" alt="${p.name}"><span>${p.name} - $${p.price}</span>`;
    selectedList.appendChild(li);
  });

  // Update progress
  const progress = selectedProducts.length;
  const progressPercent = Math.min((progress / discountThreshold) * 100, 100);
  progressFill.style.width = progressPercent + "%";
  progressText.textContent = `${progress} / ${discountThreshold} selected`;

  // Calculate prices
  let subtotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  let discount = 0;
  if (progress >= discountThreshold) {
    discount = subtotal * discountRate;
  }
  let total = subtotal - discount;

  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  discountEl.textContent = `-$${discount.toFixed(2)}`;
  totalEl.textContent = `$${total.toFixed(2)}`;

  // Enable/disable CTA
  if (progress >= discountThreshold) {
    ctaBtn.removeAttribute("disabled");
    ctaBtn.classList.add("active");
  } else {
    ctaBtn.setAttribute("disabled", true);
    ctaBtn.classList.remove("active");
  }
}

ctaBtn.addEventListener("click", () => {
  if (selectedProducts.length >= discountThreshold) {
    console.log("Bundle added:", selectedProducts);
    alert("Bundle added to cart (simulated). Check console for details.");
  }
});
