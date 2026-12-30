// ===== 1. HEADER NAVIGATION & CART DRAWER =====
const navLinks = document.querySelectorAll(".nav-links a");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});


function openCart() {
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}

function closeCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);


// ===== 2. HERO SLIDER =====
const heroSlides = document.getElementById("heroSlides");
const slides = document.querySelectorAll(".slide");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const indicators = document.querySelectorAll(".indicator");

let currentSlide = 0;
const totalSlides = slides.length;
let autoSlideInterval;

function updateSlider(index) {
  if (index >= totalSlides) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = totalSlides - 1;
  } else {
    currentSlide = index;
  }

  slides.forEach((slide, idx) => {
    slide.classList.toggle("active", idx === currentSlide);
  });

  indicators.forEach((dot) => dot.classList.remove("active"));
  indicators[currentSlide].classList.add("active");
}

function nextSlide() {
  updateSlider(currentSlide + 1);
}

function prevSlide() {
  updateSlider(currentSlide - 1);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 3500);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

nextSlideBtn.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});

prevSlideBtn.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

indicators.forEach((dot, idx) => {
  dot.addEventListener("click", () => {
    updateSlider(idx);
    resetAutoSlide();
  });
});

updateSlider(0);
startAutoSlide();


// ===== 3. PRODUCTS =====
document.addEventListener("DOMContentLoaded", function () {
  const toggleAddProductBtn = document.getElementById("toggleAddProductBtn");
  const addProductFormWrapper = document.getElementById("addProductFormWrapper");
  const addProductForm = document.getElementById("addProductForm");
  const productsGrid = document.getElementById("productsGrid");
  const productSearchInput = document.getElementById("productSearchInput");
  const productSearchBtn = document.getElementById("productSearchBtn");

  const formHeading = addProductForm ? addProductForm.querySelector(".form-heading") : null;
  const submitProductBtn = addProductForm ? addProductForm.querySelector(".submit-product-btn") : null;

  let editingProductId = null;

  localStorage.removeItem("appleStoreAllProducts");

  function resetFormToAddMode() {
    editingProductId = null;
    if (addProductForm) addProductForm.reset();
    if (formHeading) formHeading.textContent = "Add New Product";
    if (submitProductBtn) submitProductBtn.textContent = "Submit";
  }

  if (toggleAddProductBtn && addProductFormWrapper) {
    toggleAddProductBtn.addEventListener("click", function () {
      if (addProductFormWrapper.classList.contains("active") && editingProductId !== null) {
        resetFormToAddMode();
        return;
      }
      resetFormToAddMode();
      addProductFormWrapper.classList.toggle("active");
    });
  }

  function createProductCardElement(product) {
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("data-id", product.id);
    card.setAttribute("data-name", product.name);
    card.setAttribute("data-price", Number(product.price).toFixed(2));
    card.setAttribute("data-qty", product.qty);
    card.setAttribute("data-image", product.image || "");

    const imgHtml = product.image
      ? `<img src="${product.image}" alt="${product.name}" />`
      : "";

    card.innerHTML = `
      <div class="product-img-box">
        ${imgHtml}
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-qty">Quantity: <span>${product.qty}</span></p>
        <p class="product-price">PKR:<span>${Number(product.price).toFixed(2)}</span></p>
        <div class="product-actions">
          <button type="button" class="buy-btn">Buy 1</button>
          <button type="button" class="edit-btn">Edit</button>
          <button type="button" class="delete-btn">Delete</button>
        </div>
      </div>
    `;
    return card;
  }

  const savedCustomProducts = JSON.parse(localStorage.getItem("appleStoreCustomProducts")) || [];
  savedCustomProducts.forEach(function (prod) {
    productsGrid.appendChild(createProductCardElement(prod));
  });

  if (addProductForm) {
    addProductForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameVal = document.getElementById("productNameInput").value.trim();
      const qtyVal = parseInt(document.getElementById("productQtyInput").value, 10);
      const priceVal = parseFloat(document.getElementById("productPriceInput").value);
      const fileInput = document.getElementById("productImageFile");
      const urlVal = document.getElementById("productImageUrl").value.trim();

      if (!nameVal || isNaN(qtyVal) || isNaN(priceVal)) return;

      function saveOrUpdateProduct(imageSrc) {
        let customSaved = JSON.parse(localStorage.getItem("appleStoreCustomProducts")) || [];

        if (editingProductId) {
          const oldCard = productsGrid.querySelector(`.product-card[data-id="${editingProductId}"]`);
          const oldImage = oldCard ? oldCard.getAttribute("data-image") || "" : "";
          const finalImage = imageSrc !== null ? imageSrc : oldImage;

          const updatedProduct = {
            id: editingProductId,
            name: nameVal,
            qty: qtyVal,
            price: priceVal.toFixed(2),
            image: finalImage
          };

          if (editingProductId.startsWith("custom-")) {
            const idx = customSaved.findIndex((p) => p.id === editingProductId);
            if (idx !== -1) {
              customSaved[idx] = updatedProduct;
              localStorage.setItem("appleStoreCustomProducts", JSON.stringify(customSaved));
            }
          }

          const updatedCardEl = createProductCardElement(updatedProduct);
          if (oldCard) {
            productsGrid.replaceChild(updatedCardEl, oldCard);
          }
        } else {
          const newProduct = {
            id: "custom-" + Date.now(),
            name: nameVal,
            qty: qtyVal,
            price: priceVal.toFixed(2),
            image: imageSrc || ""
          };

          customSaved.push(newProduct);
          localStorage.setItem("appleStoreCustomProducts", JSON.stringify(customSaved));

          const cardElement = createProductCardElement(newProduct);
          productsGrid.appendChild(cardElement);
        }

        resetFormToAddMode();
        addProductFormWrapper.classList.remove("active");
      }

      if (fileInput && fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (event) {
          saveOrUpdateProduct(event.target.result);
        };
        reader.readAsDataURL(fileInput.files[0]);
      } else if (urlVal) {
        saveOrUpdateProduct(urlVal);
      } else {
        saveOrUpdateProduct(editingProductId ? null : "");
      }
    });
  }

  if (productsGrid) {
    productsGrid.addEventListener("click", function (e) {
      const editBtn = e.target.closest(".edit-btn");
      const deleteBtn = e.target.closest(".delete-btn");

      if (deleteBtn) {
        const card = deleteBtn.closest(".product-card");
        if (!card) return;
        const id = card.getAttribute("data-id");

        if (id && id.startsWith("custom-")) {
          let customSaved = JSON.parse(localStorage.getItem("appleStoreCustomProducts")) || [];
          customSaved = customSaved.filter((p) => p.id !== id);
          localStorage.setItem("appleStoreCustomProducts", JSON.stringify(customSaved));
        }

        card.remove();

        if (editingProductId === id) {
          resetFormToAddMode();
          addProductFormWrapper.classList.remove("active");
        }
      }

      if (editBtn) {
        const card = editBtn.closest(".product-card");
        if (!card) return;

        editingProductId = card.getAttribute("data-id");
        const currentName = card.getAttribute("data-name");
        const currentQty = card.getAttribute("data-qty");
        const currentPrice = card.getAttribute("data-price");
        const currentImg = card.getAttribute("data-image") || "";

        document.getElementById("productNameInput").value = currentName;
        document.getElementById("productQtyInput").value = currentQty;
        document.getElementById("productPriceInput").value = currentPrice;
        document.getElementById("productImageUrl").value = currentImg.startsWith("data:") ? "" : currentImg;

        if (formHeading) formHeading.textContent = "Edit Product";
        if (submitProductBtn) submitProductBtn.textContent = "Update Product";

        addProductFormWrapper.classList.add("active");
        addProductFormWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  function filterProducts() {
    const query = productSearchInput.value.toLowerCase().trim();
    const allCards = productsGrid.querySelectorAll(".product-card");

    allCards.forEach(function (card) {
      const productName = (card.getAttribute("data-name") || "").toLowerCase();
      if (productName.includes(query)) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }

  if (productSearchInput) {
    productSearchInput.addEventListener("input", filterProducts);
  }

  if (productSearchBtn) {
    productSearchBtn.addEventListener("click", filterProducts);
  }
});


// ===== 4. SHOPPING CART =====
document.addEventListener("DOMContentLoaded", function () {
  const productsGrid = document.getElementById("productsGrid");
  const cartCountBadge = document.getElementById("cartCount");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartTotalEl = document.getElementById("cartTotal");

  let cart = [];

  function updateCardStockDisplay(productId, newStock) {
    const card = productsGrid.querySelector(`.product-card[data-id="${productId}"]`);
    if (!card) return;

    card.setAttribute("data-qty", newStock);
    const qtySpan = card.querySelector(".product-qty span");
    if (qtySpan) {
      qtySpan.textContent = newStock;
    }

    const buyBtn = card.querySelector(".buy-btn");
    if (buyBtn) {
      if (newStock <= 0) {
        buyBtn.disabled = true;
        buyBtn.textContent = "Out of Stock";
        buyBtn.style.backgroundColor = "#9e9e9e";
        buyBtn.style.cursor = "not-allowed";
      } else {
        buyBtn.disabled = false;
        buyBtn.textContent = "Buy 1";
        buyBtn.style.backgroundColor = "";
        buyBtn.style.cursor = "pointer";
      }
    }
  }

  function renderCart() {
    if (!cartItemsContainer || !cartTotalEl || !cartCountBadge) return;

    cartItemsContainer.innerHTML = "";
    let totalItems = 0;
    let grandTotal = 0;

    cart.forEach(function (item) {
      const subtotal = item.price * item.qty;
      totalItems += item.qty;
      grandTotal += subtotal;

      const table = document.createElement("table");
      table.className = "cart-item-table";
      table.innerHTML = `
        <tbody>
          <tr>
            <th>Product</th>
            <td>${item.name}</td>
          </tr>
          <tr>
            <th>Price</th>
            <td>Rs:${item.price.toFixed(2)}</td>
          </tr>
          <tr>
            <th>Quantity</th>
            <td>
              <div class="cart-qty-controls">
                <button type="button" class="cart-qty-btn qty-decrease" data-id="${item.id}">-</button>
                <span>${item.qty}</span>
                <button type="button" class="cart-qty-btn qty-increase" data-id="${item.id}">+</button>
              </div>
            </td>
          </tr>
          <tr>
            <th>Subtotal</th>
            <td>Rs:${subtotal.toFixed(2)}</td>
          </tr>
          <tr>
            <th>Action</th>
            <td>
              <button type="button" class="cart-remove-btn" data-id="${item.id}">Remove</button>
            </td>
          </tr>
        </tbody>
      `;
      cartItemsContainer.appendChild(table);
    });

    cartCountBadge.textContent = totalItems;
    cartTotalEl.textContent = grandTotal.toFixed(2);
  }

  if (productsGrid) {
    productsGrid.addEventListener("click", function (e) {
      const buyBtn = e.target.closest(".buy-btn");
      if (!buyBtn) return;

      const card = buyBtn.closest(".product-card");
      if (!card) return;

      const id = card.getAttribute("data-id");
      const name = card.getAttribute("data-name");
      const price = parseFloat(card.getAttribute("data-price"));
      const availableQty = parseInt(card.getAttribute("data-qty"), 10);

      if (availableQty <= 0) return;

      updateCardStockDisplay(id, availableQty - 1);

      const existingItem = cart.find((item) => item.id === id);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({
          id: id,
          name: name,
          price: price,
          qty: 1
        });
      }

      renderCart();
    });
  }

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", function (e) {
      const decreaseBtn = e.target.closest(".qty-decrease");
      const increaseBtn = e.target.closest(".qty-increase");
      const removeBtn = e.target.closest(".cart-remove-btn");

      if (decreaseBtn) {
        const id = decreaseBtn.getAttribute("data-id");
        const itemIndex = cart.findIndex((item) => item.id === id);
        if (itemIndex === -1) return;

        const card = productsGrid.querySelector(`.product-card[data-id="${id}"]`);
        const currentStock = card ? parseInt(card.getAttribute("data-qty"), 10) : 0;
        if (card) updateCardStockDisplay(id, currentStock + 1);

        if (cart[itemIndex].qty > 1) {
          cart[itemIndex].qty -= 1;
        } else {
          cart.splice(itemIndex, 1);
        }
        renderCart();
      }

      if (increaseBtn) {
        const id = increaseBtn.getAttribute("data-id");
        const item = cart.find((item) => item.id === id);
        if (!item) return;

        const card = productsGrid.querySelector(`.product-card[data-id="${id}"]`);
        const currentStock = card ? parseInt(card.getAttribute("data-qty"), 10) : 0;

        if (currentStock > 0) {
          item.qty += 1;
          updateCardStockDisplay(id, currentStock - 1);
          renderCart();
        }
      }

      if (removeBtn) {
        const id = removeBtn.getAttribute("data-id");
        const itemIndex = cart.findIndex((item) => item.id === id);
        if (itemIndex === -1) return;

        const removedQty = cart[itemIndex].qty;
        const card = productsGrid.querySelector(`.product-card[data-id="${id}"]`);
        if (card) {
          const currentStock = parseInt(card.getAttribute("data-qty"), 10);
          updateCardStockDisplay(id, currentStock + removedQty);
        }

        cart.splice(itemIndex, 1);
        renderCart();
      }
    });
  }
});


// ===== 5. NEWSLETTER =====
document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  if (newsletterForm && newsletterEmail && newsletterMsg) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailValue = newsletterEmail.value.trim();
      if (!emailValue) return;

      newsletterMsg.textContent = "Thank you for subscribing with " + emailValue + "!";
      newsletterEmail.value = "";
    });
  }
});