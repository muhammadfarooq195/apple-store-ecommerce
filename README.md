# 🍎 Apple Store E-Commerce Website

A modern, responsive e-commerce web application built with **Vanilla HTML5, CSS3, and JavaScript (ES6+)**—featuring **AOS (Animate On Scroll)** animations, dynamic product management (CRUD), real-time search filtering, and an interactive shopping cart drawer.

## ✨ Key Features

- **Sticky Navigation & Cart Badge:** Smooth section scrolling with active link indicators and a live cart item counter.
- **Interactive Hero Slider:** Auto-playing product showcase slider (`MacBook Air`, `iPhone 18 Pro Max`, `Apple Watch Series 12`) with manual arrow controls and indicator dashes.
- **Smooth Scroll Animations (AOS):** Every major section—including the **About Showcase**, **Products Grid**, and **Footer**—uses **AOS (Animate On Scroll)** for smooth entrance animations as users scroll down the page.
- **Full Product CRUD (`localStorage`):**
  - **Add Product:** Collapsible form supporting custom product names, quantities, prices, and local image uploads (`FileReader` API) or image URLs.
  - **Edit & Delete:** Update existing product details in-place or remove products dynamically while persisting custom entries in browser `localStorage`.
- **Real-Time Product Search:** Instant client-side filtering across all catalog and custom-added products.
- **Dynamic Shopping Cart Drawer:**
  - Add items via **Buy 1** with automatic stock tracking.
  - Adjust item quantities (`+` / `-`), remove items, view per-item subtotals, and calculate live grand totals in **PKR**.
- **Responsive Dark Footer:** Multi-column layout with quick navigation links, brand-colored social media icons, and interactive newsletter subscription feedback.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS Variables), Vanilla JavaScript
- **Animations & Icons:** AOS (Animate On Scroll), Font Awesome 6.7.2
- **Storage:** Browser `localStorage` & `FileReader` API

## 📂 Project Structure

    apple-store/
    ├── index.html       # Main HTML structure with AOS attributes
    ├── style.css        # Complete responsive styling & transitions
    ├── script.js        # Modular Vanilla JS (Slider, CRUD, Search, Cart, Newsletter)
    ├── images/          # Hero, About, and Product visual assets
    └── README.md        # Project documentation

## 🚀 How to Run Locally

1. Clone or download this repository:

   git clone:  https://github.com/muhammadfarooq195/apple-store-ecommerce.git

2. Open the project folder and launch `index.html` directly in any modern web browser (or via VS Code Live Server).

## 🌐 Live Demo

- **Live Website:** [Apple Store E-Commerce](https://muhammadfarooq195.github.io/apple-store-ecommerce/)


## 👨‍💻 Author

**Muhammad Farooq**
- © 2026 Apple Store | Designed By Muhammad-Farooq
