const URL = "https://dummyjson.com/products";

let products = document.querySelector(".products");
let allProducts = [];   // store products globally
let deletedIds = [];    // track deleted products

function mapping(dataType) {
  let mappedData = dataType
    .filter(item => !deletedIds.includes(item.id)) // skip deleted items
    .map((items) => {
      return `  
      <div class="product" data-id="${items.id}">
        <img src=${items.images[0]} alt="product">
        <div class="product-header">
          <h3>${items.title}</h3>
          <div class="category-row">
            <h4>${items.category}</h4>
            <button class="delete-btn" onclick="deleteProduct(${items.id})">Delete</button>
          </div>
        </div>
        <div class="product-body">
          <p>${items.description}</p>
          <div class="product-price">
            <h5>$${items.discountPercentage}</h5>
            <h5>$${items.price}</h5>
          </div>
        </div>
      </div>`;
    });
  products.innerHTML = mappedData.join(" ");
}

function deleteProduct(id) {
  // save deleted id
  if (!deletedIds.includes(id)) {
    deletedIds.push(id);
  }

  // remove from DOM immediately
  const productCard = document.querySelector(`.product[data-id='${id}']`);
  if (productCard) {
    productCard.remove();
  }
}

async function fetchAPI() {
  try {
    const response = await fetch(URL);
    const data = await response.json();
    allProducts = data.products; // store in global array
    mapping(allProducts);
  } catch (error) {
    console.log("Error in fetching API: ", error);
  }
}

async function fetchCategories(categoryType) {
  let filteredData = allProducts.filter((items) => {
    return items.category === categoryType;
  });
  mapping(filteredData);
}

fetchAPI();
