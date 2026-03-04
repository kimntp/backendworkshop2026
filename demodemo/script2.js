
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getDatabase, set, ref, get, update } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

/* Add Firebase config function HERE



 Add Firebase config function HERE */

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  //first round of variables
  var productname = document.getElementById("name");
  var price = document.getElementById("price");
  var stock = document.getElementById("stock");
  var category = document.getElementById("category");
  var addBtn = document.getElementById("addBtn");

  //second round of variables
  var displayBtn = document.getElementById("displayBtn");

  //third round of variables
  const productList = document.getElementById("productList");
  const productsRef = ref(db, "products/");

  /* save item with a price, inventory number, and category to database */
  function addProduct(e){
    e.preventDefault();  // Prevent premature form submission
    set( ref(db, "products/" + productname.value), {
      name: productname.value,
      price: price.value,
      stock: stock.value,
      category: category.value
    })
    .then(() => {
      alert("Product added successfully!");
      productname.value = "";
      price.value = "";
      stock.value = "";
      category.value = "";
    })
    .catch((error) => {
      alert("Error adding product: " + error);
    });
  }

  productForm.addEventListener("submit", addProduct);

  /* helper function for display products */
 async function readDatabase() {
    const snapshot = await get (productsRef);
    if(snapshot.exists()){
      return Object.values(snapshot.val());
    } else {
      return [];
    }
}

/* Display all products from database. Format: x{Stock} Name: $Price - Category */
async function displayProducts(){
  const products = await readDatabase();
  productList.innerHTML = "";

  products.forEach((item) => {
    const li = document.createElement("li"); // create list item for each product using foreach loop
    li.textContent = `x${item.stock} ${item.name}: $${item.price} - ${item.category}`; //format product info

  const updateBtn = document.createElement("button");
  updateBtn.textContent = "Update Stock";
  updateBtn.addEventListener("click", () => {
    updateStock(item.name);
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    deleteProduct(item.name);
  });
  li.appendChild(updateBtn); // add update button to list item
  li.appendChild(delBtn); // add delete button to list item
    productList.appendChild(li); 
  });
} 

displayBtn.addEventListener("click", displayProducts);

/* Update stock quantity for a specific product*/
async function updateStock(productName) {

  const newStock = prompt("Enter new stock value:");

  if(newStock === null) return; // user pressed cancel
  if(isNaN(newStock) || newStock < 0){
    alert("Please enter a valid number");
    return;
  }

  try {
    await update(ref(db, "products/" + productName), {
      stock: Number(newStock)
    });

    alert("Stock updated successfully!");
    displayProducts(); // refresh list

  } catch (error) {
    alert("Error updating stock: " + error);
  }
}

/* Delete a specific product */
async function deleteProduct(productName) {
  if(!confirm("Are you sure you want to delete this product?")) return;

  try {
    await set(ref(db, "products/" + productName), null);
    alert("Product deleted successfully!");
    displayProducts(); 
  } catch (error) {
    alert("Error deleting product: " + error);
  }
}
