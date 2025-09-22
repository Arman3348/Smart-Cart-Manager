const groceryItems = [
    { name: "apples", price: 2.5 },
    { name: "bananas", price: 1.2 },
    { name: "milk", price: 1.0 },
    { name: "bread", price: 1.5 },
    { name: "eggs", price: 2.0 },
    { name: "rice", price: 3.0 },
    { name: "pasta", price: 2.3 },
    { name: "chicken", price: 5.0 },
    { name: "beef", price: 7.0 },
    { name: "fish", price: 6.0 },
    { name: "cheese", price: 4.0 },
    { name: "yogurt", price: 1.8 },
    { name: "butter", price: 2.2 },
    { name: "carrots", price: 1.5 },
    { name: "potatoes", price: 2.0 },
    { name: "tomatoes", price: 2.5 },
    { name: "onions", price: 1.5 },
    { name: "garlic", price: 0.5 },
    { name: "olive oil", price: 8.0 },
    { name: "sugar", price: 1.5 },
    { name: "salt", price: 0.8 }
];

let userGroceryList = [];

function showAddItemForm() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h2>Add Grocery Item</h2>
        <label for="item-select">Select Item:</label>
        <select id="item-select">
            ${groceryItems.map((item, index) => `<option value="${index}">${item.name} - $${item.price}</option>`).join('')}
        </select>
        <label for="quantity">Quantity:</label>
        <input type="number" id="quantity" min="1" value="1">
        <button onclick="addItem()">Add Item</button>
    `;
}

function addItem() {
    const itemSelect = document.getElementById('item-select');
    const quantity = document.getElementById('quantity').value;
    const selectedItem = groceryItems[itemSelect.value];
    const item = {
        name: selectedItem.name,
        quantity: quantity,
        price: selectedItem.price * quantity
    };
    userGroceryList.push(item);
    alert(`${selectedItem.name} added successfully!`);
}

function showUpdateItemForm() {
    const content = document.getElementById('content');
    if (userGroceryList.length === 0) {
        content.innerHTML = `<p>No items available to update.</p>`;
        return;
    }
    content.innerHTML = `
        <h2>Update Grocery Item</h2>
        <label for="item-select">Select Item to Update:</label>
        <select id="item-select">
            ${userGroceryList.map((item, index) => `<option value="${index}">${item.name} - ${item.quantity} @ $${(item.price / item.quantity).toFixed(2)} each</option>`).join('')}
        </select>
        <label for="quantity">New Quantity:</label>
        <input type="number" id="quantity" min="1" value="1">
        <button onclick="updateItem()">Update Item</button>
    `;
}


function generateBill() {
    const content = document.getElementById('content');
    if (userGroceryList.length === 0) {
        content.innerHTML = `<p>No items in the cart to generate a bill.</p>`;
        return;
    }

    let total = 0;
    let billDetails = `<h2>Bill Summary</h2><table>
        <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
        </tr>`;

    userGroceryList.forEach(item => {
        billDetails += `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>$${item.price.toFixed(2)}</td>
            </tr>`;
        total += item.price;
    });

    billDetails += `
        <tr>
            <td colspan="2"><strong>Total</strong></td>
            <td><strong>$${total.toFixed(2)}</strong></td>
        </tr>
    </table>`;

    content.innerHTML = billDetails;
    userGroceryList = []; // Clear the grocery list after generating the bill
}
function updateItem() {
    const itemSelect = document.getElementById('item-select');
    const quantity = document.getElementById('quantity').value;
    const selectedItem = userGroceryList[itemSelect.value];
    selectedItem.price = (selectedItem.price / selectedItem.quantity) * quantity;
    selectedItem.quantity = quantity;
    alert(`${selectedItem.name} updated successfully!`);
}

function showDeleteItemForm() {
    const content = document.getElementById('content');
    if (userGroceryList.length === 0) {
        content.innerHTML = `<p>No items available to delete.</p>`;
        return;
    }
    content.innerHTML = `
        <h2>Delete Grocery Item</h2>
        <label for="item-select">Select Item to Delete:</label>
        <select id="item-select">
            ${userGroceryList.map((item, index) => `<option value="${index}">${item.name} - ${item.quantity} @ $${(item.price / item.quantity).toFixed(2)} each</option>`).join('')}
        </select>
        <button onclick="deleteItem()">Delete Item</button>
    `;
}

function deleteItem() {
    const itemSelect = document.getElementById('item-select');
    const selectedItemIndex = itemSelect.value;
    const selectedItem = userGroceryList[selectedItemIndex];
    userGroceryList.splice(selectedItemIndex, 1);
    alert(`${selectedItem.name} deleted successfully!`);
}

function viewItems() {
    const content = document.getElementById('content');
    if (userGroceryList.length === 0) {
        content.innerHTML = `<p>No items available.</p>`;
        return;
    }
    content.innerHTML = `
        <h2>All Grocery Items</h2>
        <table>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Quantity</th>
                <th>Price</th>
            </tr>
            ${userGroceryList.map((item, index) => `
                <tr>
                    <td>${index}</td>
                    <td>${item.name}</td>
                    <td>${item.quantity}</td>
                    <td>$${item.price.toFixed(2)}</td>
                </tr>
            `).join('')}
        </table>
    `;
}
