
// Dirty South Workwear
// Level 2 - Week 8 Capstone Project

// Challenge A: Products from data

const products = [
  {
    name: "Steel Toe Work Boots",
    category: "Footwear",
    price: 89.99,
    description: "Heavy-duty work boots for demanding jobs.",
    icon: "🥾"
  },
  {
    name: "Hi-Vis Work Shirt",
    category: "Clothing",
    price: 24.99,
    description: "Bright safety yellow work shirt.",
    icon: "🦺"
  },
  {
    name: "Heavy-Duty Work Gloves",
    category: "Safety",
    price: 14.99,
    description: "Durable gloves for everyday work.",
    icon: "🧤"
  },
  {
    name: "Safety Hard Hat",
    category: "Safety",
    price: 29.99,
    description: "Hard hat designed for jobsite protection.",
    icon: "⛑️"
  },
  {
    name: "Heavy-Duty Work Pants",
    category: "Clothing",
    price: 39.99,
    description: "Durable work pants with multiple pockets.",
    icon: "👖"
  },
  {
    name: "Waterproof Work Jacket",
    category: "Clothing",
    price: 59.99,
    description: "Work jacket for rainy outdoor conditions.",
    icon: "🧥"
  }
];

// Get the product list from HTML

const productList = document.getElementById("product-list");

// Display products on the website

function showProducts(items) {

  // Clear the previous products

  productList.innerHTML = "";

  // Create a card for each product

  items.forEach(function(product) {

    const card = document.createElement("article");

    card.className =
      "bg-white rounded-xl shadow-lg p-6 text-center border-t-4 border-yellow-400";

    card.innerHTML = `
      <div class="text-6xl mb-4">
        ${product.icon}
      </div>

      <p class="text-sm font-bold text-gray-500 mb-2">
        ${product.category}
      </p>

      <h3 class="text-xl font-black mb-3">
        ${product.name}
      </h3>

      <p class="text-gray-600 mb-4">
        ${product.description}
      </p>

      <p class="text-2xl font-black text-black">
        $${product.price.toFixed(2)}
      </p>
    `;

    productList.appendChild(card);

  });

}

// Display all products when the page loads

showProducts(products);


// Challenge B: Category filter

// Get all category buttons

const filterButtons = document.querySelectorAll("#filters button");

// Add a click event to each button

filterButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    // Get the selected category

    const category = button.dataset.category;

    // Show all products or filter by category

    if (category === "All") {

      showProducts(products);

    } else {

      const filteredProducts = products.filter(function(product) {

        return product.category === category;

      });

      showProducts(filteredProducts);

    }

    // Reset all button colors

    filterButtons.forEach(function(btn) {

      btn.classList.remove("bg-yellow-400", "text-black");
      btn.classList.add("bg-black", "text-white");

    });

    // Highlight the selected button

    button.classList.remove("bg-black", "text-white");
    button.classList.add("bg-yellow-400", "text-black");

  });

});

